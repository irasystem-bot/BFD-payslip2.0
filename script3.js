// Handle the PDF generation when the button is clicked
document.getElementById("generatePdfButton").addEventListener("click", function() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    // Add title
    doc.setFontSize(22);
    doc.text("Payslip August 16 to 31, 2025", 100, 20, { align: "center" });

    // Table headers
    const headers = ['Description', 'Details'];
    const data = [
        ['SSS Number', document.getElementById("displaySSS").textContent],
        ['Pag-IBIG Number', document.getElementById("displayPagibig").textContent],
        ['TIN Number', document.getElementById("displayTIN").textContent],
        ['Salary', `PHP ${document.getElementById("displaySalary").textContent}`],
        ['Deductions', `PHP ${document.getElementById("displayDeductions").textContent}`],
        ['Net Salary', `PHP ${document.getElementById("displayNetSalary").textContent}`]
    ];

    // Table position and formatting
    const tableStartX = 20;
    const tableStartY = 40;
    const columnWidths = [90, 80]; // Adjust column widths if necessary
    const rowHeight = 10;

    // Draw table headers
    doc.setFontSize(12);
    doc.text(headers[0], tableStartX, tableStartY);
    doc.text(headers[1], tableStartX + columnWidths[0], tableStartY);

    // Draw table border (top border of table)
    doc.setLineWidth(0.5);
    doc.line(tableStartX - 2, tableStartY + 2, tableStartX + columnWidths[0] + columnWidths[1] + 2, tableStartY + 2);

    // Draw each row and its borders
    let rowY = tableStartY + rowHeight;
    data.forEach((row, index) => {
        // Draw the text
        doc.text(row[0], tableStartX, rowY); // Description
        doc.text(row[1], tableStartX + columnWidths[0], rowY); // Details

        // Draw border for the row
        doc.line(tableStartX - 2, rowY + 2, tableStartX + columnWidths[0] + columnWidths[1] + 2, rowY + 2);

        // Draw the left and right vertical borders for the row
        doc.line(tableStartX - 2, rowY - rowHeight + 2, tableStartX - 2, rowY + 2); // Left vertical border
        doc.line(tableStartX + columnWidths[0] + columnWidths[1] + 2, rowY - rowHeight + 2, tableStartX + columnWidths[0] + columnWidths[1] + 2, rowY + 2); // Right vertical border
        
        // Move to the next row
        rowY += rowHeight;
    });

    // Draw bottom border
    doc.line(tableStartX - 2, rowY - 2, tableStartX + columnWidths[0] + columnWidths[1] + 2, rowY - 2);

    // Output the PDF and prompt for download
    doc.save("payslip.pdf");
});
