// invoiceTemplate.js
export const generateInvoiceHTML = (invoiceData) => {
  return `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="utf-8">
    <title>Invoice</title>
    <style>
      body { font-family: Arial, sans-serif; padding: 20px; }
      h1 { color: #333; }
      table { width: 100%; border-collapse: collapse; margin-top: 20px; }
      table, th, td { border: 1px solid #ccc; }
      th, td { padding: 10px; text-align: left; }
      th { background-color: #f5f5f5; }
      .total { font-weight: bold; }
    </style>
  </head>
  <body>
    <h1>Invoice #${invoiceData.id}</h1>
    <p>Date: ${invoiceData.date}</p>
    <p>Customer: ${invoiceData.customer}</p>
    <table>
      <tr>
        <th>Item</th><th>Quantity</th><th>Price</th><th>Total</th>
      </tr>
      ${invoiceData.items.map(item => `
        <tr>
          <td>${item.name}</td>
          <td>${item.qty}</td>
          <td>₹${item.price}</td>
          <td>₹${item.qty * item.price}</td>
        </tr>
      `).join('')}
      <tr class="total">
        <td colspan="3">Grand Total</td>
        <td>₹${invoiceData.items.reduce((acc, item) => acc + (item.qty * item.price), 0)}</td>
      </tr>
    </table>
  </body>
  </html>
  `;
};
