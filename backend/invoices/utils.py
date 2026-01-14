import io
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import letter
from reportlab.lib.units import inch

def generate_invoice_pdf(invoice):
    buffer = io.BytesIO()
    p = canvas.Canvas(buffer, pagesize=letter)
    
    # Header
    p.setFont("Helvetica-Bold", 24)
    p.drawString(inch, 10.5 * inch, f"{invoice.portal.name}")
    
    p.setFont("Helvetica", 12)
    p.drawString(inch, 10.2 * inch, "Invoice")
    p.drawRightString(7.5 * inch, 10.2 * inch, f"Date: {invoice.created_at.strftime('%Y-%m-%d')}")
    p.drawRightString(7.5 * inch, 10 * inch, f"Invoice #: {invoice.invoice_number}")

    # Client Info
    p.drawString(inch, 9 * inch, "Bill To:")
    p.setFont("Helvetica-Bold", 12)
    p.drawString(inch, 8.8 * inch, f"{invoice.client.user.get_full_name() or invoice.client.user.email}")
    p.setFont("Helvetica", 10)
    p.drawString(inch, 8.6 * inch, f"{invoice.client.business_name}")
    p.drawString(inch, 8.4 * inch, f"{invoice.client.address}")

    # Items Table Header
    p.line(inch, 7.5 * inch, 7.5 * inch, 7.5 * inch)
    p.drawString(inch, 7.3 * inch, "Description")
    p.drawString(5 * inch, 7.3 * inch, "Qty")
    p.drawString(6 * inch, 7.3 * inch, "Price")
    p.drawString(7 * inch, 7.3 * inch, "Total")
    p.line(inch, 7.2 * inch, 7.5 * inch, 7.2 * inch)

    # Items
    y = 7 * inch
    for item in invoice.items.all():
        p.drawString(inch, y, item.description)
        p.drawString(5 * inch, y, str(item.quantity))
        p.drawString(6 * inch, y, f"{invoice.currency} {item.unit_price}")
        p.drawString(7 * inch, y, f"{invoice.currency} {item.total_price}")
        y -= 0.3 * inch

    # Total
    p.line(inch, y, 7.5 * inch, y)
    p.setFont("Helvetica-Bold", 14)
    p.drawString(5 * inch, y - 0.5 * inch, "Total Amount:")
    p.drawRightString(7.5 * inch, y - 0.5 * inch, f"{invoice.currency} {invoice.amount}")

    p.showPage()
    p.save()
    
    buffer.seek(0)
    return buffer
