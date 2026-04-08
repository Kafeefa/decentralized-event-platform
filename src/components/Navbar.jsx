import { useState } from "react";
import { connectWallet } from "../web3";
import logo from "../assets/logo.png";

function Navbar() {
  const [account, setAccount] = useState("");

  const handleConnect = async () => {
    const acc = await connectWallet();
    setAccount(acc);
  };

  return (
    <div style={{ position: "relative", marginBottom: "15px" }}>
      
      {/* Wallet Button (Top Right) */}
      <div style={{ position: "absolute", top: "10px", right: "20px" }}>
        {account ? (
          <p style={{ fontWeight: "bold" }}>
            {account.slice(0, 6)}...{account.slice(-4)}
          </p>
        ) : (
          <button onClick={handleConnect}>
            Connect Wallet
          </button>
        )}
      </div>

      {/* Centered Logo */}
      <div style={{ textAlign: "center" }}>
        <img 
          src={logo} 
          alt="Eventro Logo" 
          style={{ width: "400px" }}
        />
      </div>

    </div>
  );
}

export default Navbar;