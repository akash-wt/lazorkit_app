export interface WalletInfo {
    credentialId: string;           // Unique WebAuthn credential ID (Base64). Authentication.
    passkeyPubkey: number[];        // Raw public key bytes of the passkey.
    smartWallet: string;            // **YOUR SOLANA WALLET ADDRESS** (Base58). Use this for funds.
    walletDevice: string;           // Internal PDA for device management.
    platform: string;               // Platform info (e.g. 'web', 'macIntel').
    accountName?: string;           // The user's account name (if available).
}