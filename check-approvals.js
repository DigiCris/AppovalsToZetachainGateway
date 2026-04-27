import { ethers } from "ethers";
import "dotenv/config";

/* =========================
   CONFIG
========================= */

export const CHAINS = {
  ethereum: {
    chainId: 1,
    rpc: process.env.ETH_RPC_URL,
    tokens: {
      USDC: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
      USDT: "0xdAC17F958D2ee523a2206206994597C13D831ec7",
      DAI: "0x6B175474E89094C44Da98b954EedeAC495271d0F",
      WBTC: "0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599",
      PEPE: "0x6982508145454Ce325dDbE47a25d4ec3d2311933",
      SHIB: "0x95aD61b0a150d79219dCF64E1E6Cc01f0B64C4cE",
      CBBTC: "0xcbB7C0000aB88B473b1f5aFd9ef808440eed33Bf",
      NPC: "0x8eD97a637A790Be1feff5e888d43629dc05408F6",
      ULTI: "0x0E7779e698052f8fe56C415C3818FCf89de9aC6D"
    }
  },

  base: {
    chainId: 8453,
    rpc: process.env.BASE_RPC_URL,
    tokens: {
      USDC: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
      CBBTC: "0xcbB7C0000aB88B473b1f5aFd9ef808440eed33Bf"
    }
  },

  arbitrum: {
    chainId: 42161,
    rpc: process.env.ARB_RPC_URL,
    tokens: {
      USDC: "0xaf88d065e77c8cC2239327C5EDb3A432268e5831",
      USDT: "0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9"
    }
  },

  polygon: {
    chainId: 137,
    rpc: process.env.POL_RPC_URL,
    tokens: {
      USDC: "0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359",
      USDT: "0xc2132D05D31c914a87C6611C10748AEb04B58e8F"
    }
  },

  bsc: {
    chainId: 56,
    rpc: process.env.BSC_RPC_URL,
    tokens: {
      USDC: "0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d",
      USDT: "0x55d398326f99059fF775485246999027B3197955",
      ULTI: "0x0E7779e698052f8fe56C415C3818FCf89de9aC6D"
    }
  },

  avalanche: {
    chainId: 43114,
    rpc: process.env.AVAX_RPC_URL,
    tokens: {
      USDC: "0xB97EF9Ef8734C71904D8002F8b6Bc66Dd9c48a6E",
      USDT: "0x9702230A8Ea53601f5cD2dc00fDBc13d4dF4A8c7"
    }
  },

  zetachain: {
    chainId: 7000,
    rpc: process.env.ZETA_RPC_URL,
    tokens: {
      "USDC.ARB": "0x0327f0660525b15Cdb8f1f5FBF0dD7Cd5Ba182aD",
      "USDC.BSC": "0x05BA149A7bd6dC1F937fA9046A9e05C05f3b18b0",
      "USDT.ARB": "0x0ca762FA958194795320635c11fF0C45C6412958",
      "USDC.ETH": "0x0cbe0dF132a6c6B4a2974Fa1b7Fb953CF0Cc798a",
      "ETH.BASE": "0x1de70f3e971B62A0707dA18100392af14f7fB677",
      "PEPE.ETH": "0x236b0DE675cC8F46AE186897fCCeFe3370C9eDeD",
      "USDT.AVAX": "0x2Db395976CDb9eeFCc8920F4F2f0736f1D575794",
      "CBBTC.ETH": "0x3e128c169564DD527C8e9bd85124BF6A890E5a5f",
      "SHIB.ETH": "0x777915D031d1e8144c90D025C594b3b8Bf07a08d",
      "USDT.ETH": "0x7c8dDa80bbBE1254a7aACf3219EBe1481c6E01d7",
      "USDT.BSC": "0x91d4F0D54090Df2D81e834c3c8CE71C6c865e79F",
      "USDC.BASE": "0x96152E6180E085FA57c7708e18AF8F05e37B479D",
      "USDC.AVAX": "0xa52Ad01A1d62b408fFe06C2467439251da61E4a9",
      "ETH.ARB": "0xA614Aebf7924A3Eb4D066aDCA5595E4980407f1d",
      "DAI.ETH": "0xcC683A782f4B30c138787CB5576a86AF66fdc31d",
      "WBTC.ETH": "0xd0eFed75622e7AA4555EE44F296dA3744E3ceE19",
      "ULTI.BSC": "0xD10932EB3616a937bd4a2652c87E9FeBbAce53e5",
      "USDT.POL": "0xdbfF6471a79E5374d771922F2194eccc42210B9F",
      "USDC.SUI": "0xe134d947644F90486C8106Ee528b1CD3e54A385e",
      "NPC.ETH": "0xe1A4f44b12eb72DC6da556Be9Ed1185141d7C23c",
      "ULTI.ETH": "0xe573a6e11f8506620F123DBF930222163D46BCB6",
      "CBBTC.BASE": "0xE80e3e8Ac1C19c744d4c2147172489BEAF23E3C5",
      "USDC.POL": "0xfC9201f4116aE6b054722E10b98D904829b469c3"
    }
  }
};

export const APPROVAL_SPENDERS_TO_CHECK = {
  ethereum: [
    "0x48B9AACC350b20147001f88821d31731Ba4C30ed",
    "0x0Bad40D9e9C369f2223c835E108f43a45fd223B5"
  ],
  base: [
    "0x48B9AACC350b20147001f88821d31731Ba4C30ed",
    "0x0Bad40D9e9C369f2223c835E108f43a45fd223B5"
  ],
  arbitrum: [
    "0x1C53e188Bc2E471f9D4A4762CFf843d32C2C8549",
    "0xECe33274237E6422f2668eD7dEE5901b16336aA0"
  ],
  polygon: [
    "0x48B9AACC350b20147001f88821d31731Ba4C30ed",
    "0x0Bad40D9e9C369f2223c835E108f43a45fd223B5"
  ],
  bsc: [
    "0x48B9AACC350b20147001f88821d31731Ba4C30ed",
    "0x0Bad40D9e9C369f2223c835E108f43a45fd223B5"
  ],
  avalanche: [
    "0x1C53e188Bc2E471f9D4A4762CFf843d32C2C8549",
    "0xECe33274237E6422f2668eD7dEE5901b16336aA0"
  ],
  zetachain: [
    "0xfEDD7A6e3Ef1cC470fbfbF955a22D793dDC0F44E"
  ]
};

const ERC20_ABI = [
  "function allowance(address owner, address spender) view returns (uint256)",
  "function decimals() view returns (uint8)"
];

async function getAllowance(tokenAddress, provider, owner, spender) {
  const iface = new ethers.Interface(ERC20_ABI);
  const data = iface.encodeFunctionData("allowance", [owner, spender]);

  const result = await provider.call({ to: tokenAddress, data });

  return ethers.AbiCoder.defaultAbiCoder().decode(["uint256"], result)[0];
}

async function getDecimals(tokenAddress, provider) {
  try {
    const token = new ethers.Contract(tokenAddress, ERC20_ABI, provider);
    return await token.decimals();
  } catch {
    return 18;
  }
}

export async function checkApprovalsByNetwork(networkKey, owner) {
  const chain = CHAINS[networkKey];
  const spenders = APPROVAL_SPENDERS_TO_CHECK[networkKey];

  if (!chain) throw new Error(`Red no soportada: ${networkKey}`);
  if (!chain.rpc) throw new Error(`Falta RPC en .env para ${networkKey}`);
  if (!spenders) throw new Error(`No hay spenders para ${networkKey}`);
  if (!ethers.isAddress(owner)) throw new Error(`Address inválida`);

  const network = ethers.Network.from(chain.chainId);
  const provider = new ethers.JsonRpcProvider(chain.rpc, network, {
    staticNetwork: network
  });

  console.log(`\n=== ${networkKey.toUpperCase()} ===`);

  const results = [];

  for (const [symbol, tokenAddress] of Object.entries(chain.tokens)) {
    for (const spender of spenders) {
      try {
        const allowance = await getAllowance(tokenAddress, provider, owner, spender);

        if (allowance > 0n) {
          const decimals = await getDecimals(tokenAddress, provider);
          const formatted = ethers.formatUnits(allowance, decimals);

          console.log(`FOUND > 0 | ${symbol}`);
          console.log(`  token: ${tokenAddress}`);
          console.log(`  spender: ${spender}`);
          console.log(`  allowance: ${formatted}`);
          console.log(`  raw: ${allowance.toString()}`);

          results.push({
            network: networkKey,
            symbol,
            tokenAddress,
            spender,
            allowance: formatted,
            raw: allowance.toString()
          });
        }
      } catch (err) {
        console.warn(`WARN ${symbol}: ${err.shortMessage || err.message}`);
      }
    }
  }

  if (results.length === 0) {
    console.log("No approvals > 0");
  }

  provider.destroy();
  return results;
}

export async function checkAll(owner) {
  const all = [];

  for (const net of Object.keys(CHAINS)) {
    if (!APPROVAL_SPENDERS_TO_CHECK[net]) continue;

    try {
      const res = await checkApprovalsByNetwork(net, owner);
      all.push(...res);
    } catch (err) {
      console.warn(`ERROR ${net}: ${err.message}`);
    }
  }

  console.log("\n=== SUMMARY ===");

  if (all.length === 0) {
    console.log("Nada encontrado");
  } else {
    for (const x of all) {
      console.log(`${x.network} | ${x.symbol} | ${x.allowance} | spender=${x.spender}`);
    }
  }
}

const args = process.argv.slice(2);

if (args.length === 1) {
  await checkAll(args[0]);
} else if (args.length === 2) {
  await checkApprovalsByNetwork(args[0], args[1]);
} else {
  console.log("Uso:");
  console.log("node check-approvals.js 0xfb6e1882038220c45c8935a4745d27f4fdc2af1a");
  console.log("node check-approvals.js base 0xfb6e1882038220c45c8935a4745d27f4fdc2af1a");
  console.log("node check-approvals.js zetachain 0x5347D1fD7CC33B9a9A854e39DDC4F5C7b1bF76AA");
}