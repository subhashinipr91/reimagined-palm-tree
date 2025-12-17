import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface OrderItem {
  name: string;
  quantity: number;
  price: number;
}

interface OrderNotificationRequest {
  orderId: string;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  shippingAddress: string;
  shippingCity: string;
  shippingPostalCode: string;
  shippingCountry: string;
  items: OrderItem[];
  total: number;
}

const handler = async (req: Request): Promise<Response> => {
  console.log("Order notification function called");

  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const orderData: OrderNotificationRequest = await req.json();
    console.log("Order data received:", JSON.stringify(orderData));

    const itemsHtml = orderData.items
      .map(
        (item) => `
        <tr>
          <td style="padding: 12px; border-bottom: 1px solid #e5e5e5;">${item.name}</td>
          <td style="padding: 12px; border-bottom: 1px solid #e5e5e5; text-align: center;">${item.quantity}</td>
          <td style="padding: 12px; border-bottom: 1px solid #e5e5e5; text-align: right;">$${item.price.toFixed(2)}</td>
          <td style="padding: 12px; border-bottom: 1px solid #e5e5e5; text-align: right;">$${(item.price * item.quantity).toFixed(2)}</td>
        </tr>
      `
      )
      .join("");

    const emailHtml = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>New Order Notification</title>
      </head>
      <body style="font-family: 'Georgia', serif; background-color: #f8f6f3; margin: 0; padding: 20px;">
        <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
          <div style="background-color: #2d4a3e; padding: 30px; text-align: center;">
            <h1 style="color: #ffffff; margin: 0; font-size: 28px;">🌿 New Order Received!</h1>
          </div>
          
          <div style="padding: 30px;">
            <div style="background-color: #f0ebe3; padding: 20px; border-radius: 8px; margin-bottom: 25px;">
              <h2 style="color: #2d4a3e; margin: 0 0 10px 0; font-size: 18px;">Order #${orderData.orderId.slice(0, 8).toUpperCase()}</h2>
              <p style="color: #666; margin: 0;">Placed on ${new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
            </div>

            <h3 style="color: #2d4a3e; border-bottom: 2px solid #2d4a3e; padding-bottom: 10px;">Customer Details</h3>
            <table style="width: 100%; margin-bottom: 25px;">
              <tr>
                <td style="padding: 8px 0; color: #666;"><strong>Name:</strong></td>
                <td style="padding: 8px 0;">${orderData.customerName}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #666;"><strong>Email:</strong></td>
                <td style="padding: 8px 0;">${orderData.customerEmail}</td>
              </tr>
              ${orderData.customerPhone ? `
              <tr>
                <td style="padding: 8px 0; color: #666;"><strong>Phone:</strong></td>
                <td style="padding: 8px 0;">${orderData.customerPhone}</td>
              </tr>
              ` : ''}
            </table>

            <h3 style="color: #2d4a3e; border-bottom: 2px solid #2d4a3e; padding-bottom: 10px;">Shipping Address</h3>
            <p style="color: #333; line-height: 1.6; margin-bottom: 25px;">
              ${orderData.shippingAddress}<br>
              ${orderData.shippingCity}, ${orderData.shippingPostalCode}<br>
              ${orderData.shippingCountry}
            </p>

            <h3 style="color: #2d4a3e; border-bottom: 2px solid #2d4a3e; padding-bottom: 10px;">Order Items</h3>
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 25px;">
              <thead>
                <tr style="background-color: #f0ebe3;">
                  <th style="padding: 12px; text-align: left; color: #2d4a3e;">Product</th>
                  <th style="padding: 12px; text-align: center; color: #2d4a3e;">Qty</th>
                  <th style="padding: 12px; text-align: right; color: #2d4a3e;">Price</th>
                  <th style="padding: 12px; text-align: right; color: #2d4a3e;">Subtotal</th>
                </tr>
              </thead>
              <tbody>
                ${itemsHtml}
              </tbody>
            </table>

            <div style="background-color: #2d4a3e; padding: 20px; border-radius: 8px; text-align: right;">
              <span style="color: #f0ebe3; font-size: 18px;">Total: </span>
              <span style="color: #ffffff; font-size: 24px; font-weight: bold;">$${orderData.total.toFixed(2)}</span>
            </div>
          </div>

          <div style="background-color: #f0ebe3; padding: 20px; text-align: center;">
            <p style="color: #666; margin: 0; font-size: 14px;">
              This is an automated notification from your Terra Organics store.
            </p>
          </div>
        </div>
      </body>
      </html>
    `;

    // Using Resend account email - to send to other addresses, verify a domain at resend.com/domains
    const recipientEmail = "subharajah02001@gmail.com";
    console.log("Sending email to", recipientEmail);

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "Terra Organics <onboarding@resend.dev>",
        to: [recipientEmail],
        subject: `🌿 New Order #${orderData.orderId.slice(0, 8).toUpperCase()} - $${orderData.total.toFixed(2)}`,
        html: emailHtml,
      }),
    });

    if (!res.ok) {
      const error = await res.text();
      console.error("Resend API error:", error);
      throw new Error(`Failed to send email: ${error}`);
    }

    const data = await res.json();
    console.log("Email sent successfully:", data);

    return new Response(JSON.stringify({ success: true, data }), {
      status: 200,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });
  } catch (error: any) {
    console.error("Error in send-order-notification function:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
