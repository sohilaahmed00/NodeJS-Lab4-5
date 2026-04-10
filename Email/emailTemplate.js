export const emailTemplate = (token) => {
  return `
    <h2>Welcome</h2>
    <p>Click the button below to verify your account</p>
    <a href="http://localhost:3000/verify/${token}">Verify Account</a>
  `;
};