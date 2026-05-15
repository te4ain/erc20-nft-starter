// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title AranToken
 * @dev ERC-20 token with owner-controlled minting and burning.
 */
contract AranToken is ERC20, Ownable {
    /**
     * @dev Mints the initial supply to the deployer.
     * @param name_ Token name
     * @param symbol_ Token symbol
     * @param initialSupply Initial supply (in whole tokens — decimals applied automatically)
     */
    constructor(
        string memory name_,
        string memory symbol_,
        uint256 initialSupply
    ) ERC20(name_, symbol_) Ownable(msg.sender) {
        _mint(msg.sender, initialSupply * 10 ** decimals());
    }

    /**
     * @dev Owner can mint additional tokens.
     */
    function mint(address to, uint256 amount) external onlyOwner {
        _mint(to, amount);
    }

    /**
     * @dev Owner can burn tokens from their own balance.
     */
    function burn(uint256 amount) external onlyOwner {
        _burn(msg.sender, amount);
    }
}
