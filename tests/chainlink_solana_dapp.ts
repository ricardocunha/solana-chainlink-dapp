import * as anchor from "@coral-xyz/anchor";
import { Program } from "@coral-xyz/anchor";
import { ChainlinkSolanaDapp } from "../target/types/chainlink_solana_dapp";
import { expect } from "chai";

// Chainlink Solana Devnet addresses (verified 2024)
const CHAINLINK_PROGRAM_ID = "HEvSKofvBgfaexv23kMabbYqxasxU3mQ4ibBMEmJWHny";
const CHAINLINK_FEED = "FmAmfoyPXiA8Vhhe6MZTr3U6rZfEZ1ctEHay1ysqCqcf"; // SOL/USD on Devnet
const DECIMALS = 8; // Chainlink SOL/USD feed uses 8 decimals

describe("Chainlink Solana DApp - SOL/USD Price Oracle", () => {
	const provider = anchor.AnchorProvider.env();
	anchor.setProvider(provider);
	const program = anchor.workspace.ChainlinkSolanaDapp as Program<ChainlinkSolanaDapp>;

	it("Successfully queries SOL/USD Price Feed", async () => {
		const resultAccount = anchor.web3.Keypair.generate();

		try {
			// Execute the price fetch transaction
			await program.methods
				.execute()
				.accounts({
					resultAccount: resultAccount.publicKey,
					user: provider.wallet.publicKey,
					systemProgram: anchor.web3.SystemProgram.programId,
					chainlinkFeed: CHAINLINK_FEED,
					chainlinkProgram: CHAINLINK_PROGRAM_ID,
				})
				.signers([resultAccount])
				.rpc();

			// Fetch the stored price
			const accountData = await program.account.resultAccount.fetch(
				resultAccount.publicKey
			);

			const price = Number(accountData.value) / Math.pow(10, DECIMALS);

			console.log(`\n✓ SOL/USD Price: $${price.toFixed(2)}`);
			console.log(`✓ Raw Value: ${accountData.value.toString()}`);

			// Assertions
			expect(accountData.value).to.not.be.null;
			expect(Number(accountData.value)).to.be.greaterThan(0);
			expect(price).to.be.greaterThan(0);
			expect(price).to.be.lessThan(10000); // Sanity check: SOL price should be reasonable
		} catch (error) {
			console.error("Error querying price feed:", error);
			throw error;
		}
	});

	it("Stores price data correctly in ResultAccount", async () => {
		const resultAccount = anchor.web3.Keypair.generate();

		await program.methods
			.execute()
			.accounts({
				resultAccount: resultAccount.publicKey,
				user: provider.wallet.publicKey,
				systemProgram: anchor.web3.SystemProgram.programId,
				chainlinkFeed: CHAINLINK_FEED,
				chainlinkProgram: CHAINLINK_PROGRAM_ID,
			})
			.signers([resultAccount])
			.rpc();

		const accountData = await program.account.resultAccount.fetch(
			resultAccount.publicKey
		);

		// Verify the account structure
		expect(accountData).to.have.property('value');
		expect(typeof accountData.value).to.equal('object'); // BN type
	});

	it("Multiple queries return valid prices", async () => {
		const queries = 3;
		const prices: number[] = [];

		for (let i = 0; i < queries; i++) {
			const resultAccount = anchor.web3.Keypair.generate();

			await program.methods
				.execute()
				.accounts({
					resultAccount: resultAccount.publicKey,
					user: provider.wallet.publicKey,
					systemProgram: anchor.web3.SystemProgram.programId,
					chainlinkFeed: CHAINLINK_FEED,
					chainlinkProgram: CHAINLINK_PROGRAM_ID,
				})
				.signers([resultAccount])
				.rpc();

			const accountData = await program.account.resultAccount.fetch(
				resultAccount.publicKey
			);

			const price = Number(accountData.value) / Math.pow(10, DECIMALS);
			prices.push(price);
		}

		console.log(`\n✓ Queried ${queries} prices:`, prices.map(p => `$${p.toFixed(2)}`));

		// All prices should be valid
		prices.forEach(price => {
			expect(price).to.be.greaterThan(0);
		});
	});
});
