import React from "react";

import "./ConfirmInfor.css";

function ConfirmInfor({ dataUser, LoginRegister, handleClose }) {
  return (
    <div className="confirm-infor-overlay">
      <div className="confirm-infor-container">
        <h2>Confirm your informations</h2>
        <table className="confirm-infor-table">
          <thead className="confirm-infor-thead">
            <tr>
              <th>Value</th>
              <th>Your Information</th>
            </tr>
          </thead>
          <tbody className="confirm-infor-tbody">
            {LoginRegister === "Register" && (
              <tr>
                <td>User Name</td>
                <td>{dataUser.userName}</td>
              </tr>
            )}
            <tr>
              <td>Email</td>
              <td>{dataUser.email}</td>
            </tr>
            <tr>
              <td>Password</td>
              <td>
                {dataUser.password ? "*".repeat(dataUser.password.length) : ""}
              </td>
            </tr>
            {LoginRegister === "Register" && (
              <tr>
                <td>Confirm Password</td>
                <td>
                  {dataUser.confirmPassword
                    ? "*".repeat(dataUser.confirmPassword.length)
                    : ""}
                </td>
              </tr>
            )}
          </tbody>
        </table>
        <div className="confirm-infor-buttons">
          <button onClick={handleClose}>Close</button>
          <button type="submit" onClick={handleClose}>
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmInfor;
