"use server"

import { Connection,PublicKey } from "@solana/web3.js";

export async function sendUSDC(
    from:string,
    to: string,
    amount:number
){

    const connection= new Connection("https://api.mainnet-beta.solana.com");

    const tx = await 

}
