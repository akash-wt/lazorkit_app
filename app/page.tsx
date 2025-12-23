"use client";
import { Button } from "@/components/ui/button";
import { ConnectButton } from "./utils/ConnectButton";
import { PublicKey, useWallet } from "@lazorkit/wallet";
import {
  createAssociatedTokenAccountInstruction,
  createTransferInstruction,
  getAssociatedTokenAddressSync,
} from "@solana/spl-token";

export default function Home() {
  const { signMessage, wallet, signAndSendTransaction } = useWallet();
  const USDC_MINT = new PublicKey(
    "EPjFWdd5AufqSSqeM2q9Qe6i5z2r3P6z5VZ6V6Eo6y1"
  );

  async function sendUSDC() {
    try {
      if (!wallet?.smartWallet) {
        alert("sender wallet not conected");
        return;
      }

      const sender = new PublicKey(wallet?.smartWallet);
      const reciver = new PublicKey(
        "CjDmHGzomRJ3bbPQkbWtbMcxmpcCV8YZqyGBeUy1Ukjc"
      );
      const senderATA = getAssociatedTokenAddressSync(USDC_MINT, sender);
      const receiverATA = getAssociatedTokenAddressSync(USDC_MINT, reciver);

      const instructions = [];
      instructions.push(
        createAssociatedTokenAccountInstruction(
          sender,
          receiverATA,
          reciver,
          USDC_MINT
        )
      );

      instructions.push(
        createTransferInstruction(
          senderATA,
          receiverATA,
          sender,
          0.001 * 1_000_000
        )
      );

      const signature = await signAndSendTransaction({
        instructions,
        transactionOptions: {
          feeToken: "USDC",
          computeUnitLimit: 500_000,
        },
      });

      console.log("TX : ", signature);
    } catch (e) {
      alert(e);
    }
  }

  // const signTx = async () => {
  //   const msg = "hi there sign msg testing";

  //   const { signature } = await signMessage(msg);
  // };

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <ConnectButton></ConnectButton>
      {/* <Button onClick={() => signTx()}> signMessage</Button> */}

      {wallet ? (
        <div>
          {/* <p> accountName :{wallet.accountName}</p> */}
          {/* <p> credentialId :{wallet.credentialId}</p> */}
          {/* <p>passkeyPubkey :{wallet.passkeyPubkey}</p> */}
          {/* <p>platform :{wallet.platform}</p> */}
          {/* <p>smartWallet :{wallet.smartWallet}</p> */}
          {/* <p>walletDevice :{wallet.walletDevice}</p> */}
        </div>
      ) : (
        <p>wallet not connected</p>
      )}

<Button onClick={()=> sendUSDC()}>send USDC</Button>

    </div>
  );
}
