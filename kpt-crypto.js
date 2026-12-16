/**
 * Karthikeya Packaging Technologies (KPT) - End-to-End Encryption Engine
 * Uses native Web Crypto API (RSA-OAEP 2048 SHA-256 + AES-256-GCM + PBKDF2 310k).
 * Private decryption keys stay strictly inside this private closure in RAM.
 */
(function () {
  "use strict";

  const PREFIX = "KPT-E2EE-V1:";
  const subtle = window.crypto && window.crypto.subtle;

  // Volatile private key kept strictly in closure memory (never in localStorage/window)
  let unlockedPrivateKey = null;

  function toBase64(buffer) {
    const bytes = new Uint8Array(buffer);
    let binary = "";
    for (let i = 0; i < bytes.byteLength; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return window.btoa(binary);
  }

  function fromBase64(b64) {
    const binary = window.atob(b64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  }

  async function deriveWrappingKey(passphrase, saltBytes, iterations) {
    const baseKey = await subtle.importKey(
      "raw",
      new TextEncoder().encode(passphrase),
      "PBKDF2",
      false,
      ["deriveKey"]
    );
    return subtle.deriveKey(
      {
        name: "PBKDF2",
        salt: saltBytes,
        iterations: iterations || 310000,
        hash: "SHA-256"
      },
      baseKey,
      { name: "AES-GCM", length: 256 },
      false,
      ["encrypt", "decrypt"]
    );
  }

  async function createVaultKeypair(passphrase) {
    if (!subtle) throw new Error("Web Crypto API is unavailable (requires HTTPS or localhost).");
    if (!passphrase || passphrase.length < 8) {
      throw new Error("Vault passphrase must be at least 8 characters.");
    }

    const keyPair = await subtle.generateKey(
      {
        name: "RSA-OAEP",
        modulusLength: 2048,
        publicExponent: new Uint8Array([1, 0, 1]),
        hash: "SHA-256"
      },
      true,
      ["encrypt", "decrypt"]
    );

    const publicJwk = await subtle.exportKey("jwk", keyPair.publicKey);
    const privateJwk = await subtle.exportKey("jwk", keyPair.privateKey);

    const salt = window.crypto.getRandomValues(new Uint8Array(16));
    const iv = window.crypto.getRandomValues(new Uint8Array(12));
    const iterations = 310000;
    const wrappingKey = await deriveWrappingKey(passphrase, salt, iterations);

    const wrappedBuffer = await subtle.encrypt(
      { name: "AES-GCM", iv },
      wrappingKey,
      new TextEncoder().encode(JSON.stringify(privateJwk))
    );

    // Re-import as non-extractable inside closure
    unlockedPrivateKey = await subtle.importKey(
      "jwk",
      privateJwk,
      { name: "RSA-OAEP", hash: "SHA-256" },
      false,
      ["decrypt"]
    );

    return {
      salt: toBase64(salt),
      iv: toBase64(iv),
      wrapped_private_key: toBase64(wrappedBuffer),
      public_jwk: publicJwk,
      iterations: iterations
    };
  }

  async function unlockVaultWithPassphrase(vaultRecord, passphrase) {
    if (!subtle) throw new Error("Web Crypto API is unavailable.");
    if (!vaultRecord || !vaultRecord.wrapped_private_key) {
      throw new Error("Admin vault record not found.");
    }

    const saltBytes = fromBase64(vaultRecord.salt);
    const ivBytes = fromBase64(vaultRecord.iv);
    const wrappedBytes = fromBase64(vaultRecord.wrapped_private_key);
    const wrappingKey = await deriveWrappingKey(passphrase, saltBytes, vaultRecord.iterations || 310000);

    let privateJwkStr;
    try {
      const plainBuf = await subtle.decrypt({ name: "AES-GCM", iv: ivBytes }, wrappingKey, wrappedBytes);
      privateJwkStr = new TextDecoder().decode(plainBuf);
    } catch (_err) {
      throw new Error("Incorrect E2EE Vault Passphrase.");
    }

    const privateJwk = JSON.parse(privateJwkStr);
    unlockedPrivateKey = await subtle.importKey(
      "jwk",
      privateJwk,
      { name: "RSA-OAEP", hash: "SHA-256" },
      false,
      ["decrypt"]
    );
    return true;
  }

  function lockVault() {
    unlockedPrivateKey = null;
  }

  function isVaultUnlocked() {
    return unlockedPrivateKey !== null;
  }

  function isEncryptedEnvelope(value) {
    return typeof value === "string" && value.startsWith(PREFIX);
  }

  async function encryptPayloadForAdmin(publicJwk, plainObj) {
    if (!subtle || !publicJwk) throw new Error("E2EE public key unavailable.");

    const rsaPublicKey = await subtle.importKey(
      "jwk",
      publicJwk,
      { name: "RSA-OAEP", hash: "SHA-256" },
      false,
      ["encrypt"]
    );

    const aesKey = await subtle.generateKey({ name: "AES-GCM", length: 256 }, true, ["encrypt", "decrypt"]);
    const rawAesKey = await subtle.exportKey("raw", aesKey);
    const encryptedAesKey = await subtle.encrypt({ name: "RSA-OAEP" }, rsaPublicKey, rawAesKey);

    const iv = window.crypto.getRandomValues(new Uint8Array(12));
    const plaintext = new TextEncoder().encode(JSON.stringify(plainObj));
    const ciphertext = await subtle.encrypt({ name: "AES-GCM", iv }, aesKey, plaintext);

    return PREFIX + JSON.stringify({
      v: 1,
      alg: "RSA-OAEP-256+AES-256-GCM",
      ek: toBase64(encryptedAesKey),
      iv: toBase64(iv),
      ct: toBase64(ciphertext)
    });
  }

  async function decryptPayloadFromClient(envelopeStr) {
    if (!isEncryptedEnvelope(envelopeStr)) return null;
    if (!unlockedPrivateKey) return { locked: true };

    const packet = JSON.parse(envelopeStr.slice(PREFIX.length));
    const rawAesKey = await subtle.decrypt(
      { name: "RSA-OAEP" },
      unlockedPrivateKey,
      fromBase64(packet.ek)
    );

    const aesKey = await subtle.importKey("raw", rawAesKey, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
    const plainBuf = await subtle.decrypt(
      { name: "AES-GCM", iv: fromBase64(packet.iv) },
      aesKey,
      fromBase64(packet.ct)
    );
    return JSON.parse(new TextDecoder().decode(plainBuf));
  }

  window.KPTCrypto = {
    isSupported: () => Boolean(subtle),
    isEncryptedEnvelope: isEncryptedEnvelope,
    isVaultUnlocked: isVaultUnlocked,
    lockVault: lockVault,
    createVaultKeypair: createVaultKeypair,
    unlockVaultWithPassphrase: unlockVaultWithPassphrase,
    encryptPayloadForAdmin: encryptPayloadForAdmin,
    decryptPayloadFromClient: decryptPayloadFromClient
  };
})();
