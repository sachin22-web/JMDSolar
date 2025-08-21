import { RequestHandler } from "express";
import nodemailer from "nodemailer";

interface QuoteRequest {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  projectType: string;
  propertyType: string;
  roofType: string;
  roofArea: string;
  avgElectricityBill: string;
  energyRequirement: string;
  timeframe: string;
  budget: string;
  hasSubsidy: string;
  additionalRequirements: string;
}

export const handleSendQuote: RequestHandler = async (req, res) => {
  try {
    const quoteData: QuoteRequest = req.body;

    // Here you would integrate with an email service like:
    // - Nodemailer with SMTP
    // - SendGrid
    // - AWS SES
    // - Other email service providers

    // For now, we'll simulate sending an email and log the data
    console.log("Quote Request Received:");
    console.log("=======================");
    console.log(`Name: ${quoteData.name}`);
    console.log(`Email: ${quoteData.email}`);
    console.log(`Phone: ${quoteData.phone}`);
    console.log(`Address: ${quoteData.address}, ${quoteData.city}, ${quoteData.state} - ${quoteData.pincode}`);
    console.log(`Project Type: ${quoteData.projectType}`);
    console.log(`Property Type: ${quoteData.propertyType}`);
    console.log(`Roof Type: ${quoteData.roofType}`);
    console.log(`Roof Area: ${quoteData.roofArea}`);
    console.log(`Average Electricity Bill: ${quoteData.avgElectricityBill}`);
    console.log(`Energy Requirement: ${quoteData.energyRequirement}`);
    console.log(`Timeframe: ${quoteData.timeframe}`);
    console.log(`Budget: ${quoteData.budget}`);
    console.log(`Government Subsidy: ${quoteData.hasSubsidy}`);
    console.log(`Additional Requirements: ${quoteData.additionalRequirements}`);
    console.log("=======================");

    // Create email content
    const emailContent = `
New Quote Request - JMD Infinity Links

Customer Details:
================
Name: ${quoteData.name}
Email: ${quoteData.email}
Phone: ${quoteData.phone}
Address: ${quoteData.address}
City: ${quoteData.city}
State: ${quoteData.state}
Pincode: ${quoteData.pincode}

Project Information:
==================
Project Type: ${quoteData.projectType}
Property Type: ${quoteData.propertyType}
Roof Type: ${quoteData.roofType}
Roof Area: ${quoteData.roofArea}
Average Monthly Electricity Bill: ${quoteData.avgElectricityBill}
Energy Requirement: ${quoteData.energyRequirement}

Timeline & Budget:
================
Expected Timeframe: ${quoteData.timeframe}
Budget Range: ${quoteData.budget}
Government Subsidy Interest: ${quoteData.hasSubsidy}

Additional Requirements:
======================
${quoteData.additionalRequirements || 'None specified'}

---
This quote request was submitted through the JMD Infinity Links website.
Please contact the customer within 24 hours.

Generated on: ${new Date().toLocaleString('en-IN')}
`;

    // Create email transporter with provided credentials
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: 'sharmaishwar970@gmail.com',
        pass: 'winfpjblpaxlnwlc'
      }
    });

    // Email options
    const mailOptions = {
      from: 'sharmaishwar970@gmail.com',
      to: 'sharmaishwar970@gmail.com',
      subject: `New Quote Request from ${quoteData.name} - JMD Infinity Links`,
      text: emailContent,
      html: `
        <html>
          <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
            <h2 style="color: #33BDFF;">New Quote Request - JMD Infinity Links</h2>

            <h3 style="color: #183351;">Customer Details:</h3>
            <table style="border-collapse: collapse; width: 100%; margin-bottom: 20px;">
              <tr><td style="padding: 8px; border: 1px solid #ddd; font-weight: bold;">Name:</td><td style="padding: 8px; border: 1px solid #ddd;">${quoteData.name}</td></tr>
              <tr><td style="padding: 8px; border: 1px solid #ddd; font-weight: bold;">Email:</td><td style="padding: 8px; border: 1px solid #ddd;">${quoteData.email}</td></tr>
              <tr><td style="padding: 8px; border: 1px solid #ddd; font-weight: bold;">Phone:</td><td style="padding: 8px; border: 1px solid #ddd;">${quoteData.phone}</td></tr>
              <tr><td style="padding: 8px; border: 1px solid #ddd; font-weight: bold;">Address:</td><td style="padding: 8px; border: 1px solid #ddd;">${quoteData.address}</td></tr>
              <tr><td style="padding: 8px; border: 1px solid #ddd; font-weight: bold;">City:</td><td style="padding: 8px; border: 1px solid #ddd;">${quoteData.city}</td></tr>
            </table>

            <h3 style="color: #183351;">Project Information:</h3>
            <table style="border-collapse: collapse; width: 100%; margin-bottom: 20px;">
              <tr><td style="padding: 8px; border: 1px solid #ddd; font-weight: bold;">Project Type:</td><td style="padding: 8px; border: 1px solid #ddd;">${quoteData.projectType}</td></tr>
              <tr><td style="padding: 8px; border: 1px solid #ddd; font-weight: bold;">Property Type:</td><td style="padding: 8px; border: 1px solid #ddd;">${quoteData.propertyType}</td></tr>
              <tr><td style="padding: 8px; border: 1px solid #ddd; font-weight: bold;">Timeline:</td><td style="padding: 8px; border: 1px solid #ddd;">${quoteData.timeframe}</td></tr>
              <tr><td style="padding: 8px; border: 1px solid #ddd; font-weight: bold;">Budget:</td><td style="padding: 8px; border: 1px solid #ddd;">${quoteData.budget}</td></tr>
            </table>

            <h3 style="color: #183351;">Additional Requirements:</h3>
            <p style="background: #f9f9f9; padding: 15px; border-left: 4px solid #33BDFF;">${quoteData.additionalRequirements || 'None specified'}</p>

            <hr style="margin: 30px 0;">
            <p style="font-size: 12px; color: #666;">
              Generated on: ${new Date().toLocaleString('en-IN')}<br>
              Please contact the customer within 24 hours.
            </p>
          </body>
        </html>
      `
    };

    try {
      // Send email
      await transporter.sendMail(mailOptions);
      console.log('Email sent successfully to sharmaishwar970@gmail.com');
    } catch (emailError) {
      console.error('Error sending email:', emailError);
      // Continue with success response even if email fails
    }

    res.json({
      success: true,
      message: "Quote request submitted successfully! We will contact you within 24 hours.",
      data: {
        requestId: `JMD-${Date.now()}`,
        submittedAt: new Date().toISOString(),
        estimatedResponse: "Within 24 hours"
      }
    });

  } catch (error) {
    console.error("Error processing quote request:", error);
    res.status(500).json({
      success: false,
      message: "Failed to submit quote request. Please try again later.",
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};
