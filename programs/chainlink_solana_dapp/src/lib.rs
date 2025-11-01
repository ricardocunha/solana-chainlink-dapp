use anchor_lang::prelude::*;
use anchor_lang::solana_program::system_program;
use chainlink_solana as chainlink;

declare_id!("BJb7e4rXyWUuwFnwwxKng9ifDYNEMMux1Cny98rdmd9t");

/// Chainlink Solana Price Oracle DApp
///
/// This program fetches real-time SOL/USD price data from Chainlink oracle
/// and stores it in a Solana account for on-chain access.
#[program]
pub mod chainlink_solana_dapp {
    use super::*;

    /// Fetches the latest SOL/USD price from Chainlink oracle
    ///
    /// # Arguments
    /// * `ctx` - Context containing all required accounts
    ///
    /// # Returns
    /// * `Result<()>` - Success or error
    pub fn execute(ctx: Context<Execute>) -> Result<()> {
        // Fetch latest round data from Chainlink price feed
        let round = chainlink::latest_round_data(
            ctx.accounts.chainlink_program.to_account_info(),
            ctx.accounts.chainlink_feed.to_account_info(),
        )?;

        // Store the price in our result account
        let result_account = &mut ctx.accounts.result_account;
        result_account.value = round.answer;
        result_account.timestamp = Clock::get()?.unix_timestamp;
        result_account.decimals = round.decimals;

        msg!("Price fetched: {} (decimals: {})", round.answer, round.decimals);

        Ok(())
    }

    /// Retrieves the stored price data
    ///
    /// # Arguments
    /// * `ctx` - Context containing the result account
    ///
    /// # Returns
    /// * `Result<()>` - Success or error
    pub fn get_price(ctx: Context<GetPrice>) -> Result<()> {
        let result_account = &ctx.accounts.result_account;
        msg!(
            "Stored price: {} (timestamp: {}, decimals: {})",
            result_account.value,
            result_account.timestamp,
            result_account.decimals
        );
        Ok(())
    }
}

/// Accounts required for executing price fetch
#[derive(Accounts)]
pub struct Execute<'info> {
    /// Account to store the fetched price data
    #[account(
        init,
        payer = user,
        space = 8 + ResultAccount::INIT_SPACE
    )]
    pub result_account: Account<'info, ResultAccount>,

    /// User paying for account creation and signing transaction
    #[account(mut)]
    pub user: Signer<'info>,

    /// Solana System Program for account creation
    #[account(address = system_program::ID)]
    /// CHECK: System program address is validated
    pub system_program: AccountInfo<'info>,

    /// Chainlink oracle program
    /// CHECK: Chainlink program address is validated by the Chainlink SDK
    pub chainlink_program: AccountInfo<'info>,

    /// Chainlink price feed account (SOL/USD)
    /// CHECK: Feed address is validated by the Chainlink SDK
    pub chainlink_feed: AccountInfo<'info>,
}

/// Accounts required for retrieving stored price
#[derive(Accounts)]
pub struct GetPrice<'info> {
    /// Account containing the stored price data
    pub result_account: Account<'info, ResultAccount>,
}

/// Account structure for storing Chainlink price data
#[account]
#[derive(InitSpace)]
pub struct ResultAccount {
    /// The price value from Chainlink (with decimals)
    pub value: i128,
    /// Unix timestamp when the price was fetched
    pub timestamp: i64,
    /// Number of decimal places in the price
    pub decimals: u8,
}