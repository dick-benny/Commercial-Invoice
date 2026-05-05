{
  "template": "commercial_invoice",
  "template_version": "v4",
  "customer": {
    "name": "Customer Name",
    "address_line_1": "Billing Street 1",
    "address_line_2": "",
    "postal_code": "000 00",
    "city": "City",
    "country": "Country",
    "phone": "+00 ...",
    "email": "customer@example.com"
  },
  "delivery": {
    "name": "Delivery Recipient",
    "address_line_1": "Delivery Street 1",
    "address_line_2": "",
    "postal_code": "000 00",
    "city": "Delivery City",
    "country": "Country",
    "phone": "+00 ...",
    "email": "delivery@example.com"
  },
  "invoice": {
    "number": "CI-1001",
    "date": "2026-05-04",
    "order_number": "ORDER-12345",
    "payment_terms": "Paid"
  },
  "shipping": {
    "incoterms": "DAP Ystad, Sweden",
    "country_of_origin": "India",
    "method": "Air / Sea / Road",
    "tracking_reference": "AWB / B/L / Tracking No."
  },
  "items": [
    {
      "item_number": 1,
      "description": "Handwoven wool rug",
      "hs_code": "570310",
      "quantity": "1",
      "unit_price": "1200.00",
      "line_total": "1200.00"
    }
 {
      "item_number": 2,
      "description": "Handwoven wool rug",
      "hs_code": "570310",
      "quantity": "2",
      "unit_price": "2400.00",
      "line_total": "2400.00"
    }

  ],
  "totals": {
    "subtotal": "2400.00",
    "freight": "100.00",
    "total_invoice_value": "2500.00",
    "currency": "EURO"
  },
  "manufacturer_name_address": "Manufacturer Name Pvt Ltd, Street Address, Jaipur, Rajasthan, India"
}