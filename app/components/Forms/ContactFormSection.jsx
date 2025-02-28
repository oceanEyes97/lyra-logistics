"use client";

import { useState } from "react";
import {
  TextInput,
  Textarea,
  Label,
  Button,
  Checkbox,
  Toast,
} from "flowbite-react";
import { FaUserCircle } from "react-icons/fa";
import { MdArrowForward } from "react-icons/md";
import { createDocument } from "@/app/firebase/config";
import MotionDiv from "../Animations/MotionDiv";
import Link from "next/link";

const customTextInputTheme = {
  field: {
    base: "relative w-full font-lato",
    input: {
      base: "block w-full border disabled:cursor-not-allowed disabled:opacity-50",
      sizes: {
        md: "p-2.5 text-sm",
      },
      colors: {
        gray: "bg-white border-white text-oxfordBlue placeholder-oxfordBlue/60 focus:border-blueGray focus:ring-blueGray",
      },
      withAddon: {
        on: "rounded-lg",
        off: "rounded-lg",
      },
    },
  },
};

const customTextareaTheme = {
  base: "block w-full border rounded-lg disabled:cursor-not-allowed disabled:opacity-50 font-lato",
  colors: {
    gray: "bg-white border-white text-oxfordBlue placeholder-oxfordBlue/60 focus:border-blueGray focus:ring-blueGray",
  },
};

const ContactFormSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    phoneNumber: "",
    email: "",
    company: "",
    message: "",
    acceptTerms: false,
    acceptPrivacy: false,
    acceptMarketing: false,
  });

  const [toast, setToast] = useState({ visible: false, message: "", type: "" });
  const [loading, setLoading] = useState(false);
  const [reqFields, setReqFields] = useState(false);

  const handleChange = (e) => {
    const { id, value, type, checked } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [id]: type === "checkbox" ? checked : value || "",
    }));
  };

  const generateEmailContent = (formData) => {
    return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>New Message - Contact Form</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            background-color: #101B32; /* Oxford Blue */
            color: #FFFFFF;
            padding: 20px;
          }
          .container {
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
            background-color: #101B32; /* Oxford Blue */
            border-radius: 8px;
            box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);
          }
          p
          {
            color: #FFFFFF !important;
          }
          h1 {
            color: #FDAB17; /* Orange Web */
            text-align: center;
          }
          .divider {
            border-top: 2px solid #FDAB17;
            margin: 15px 0;
          }
          ul {
            list-style: none;
            padding: 0;
          }
          ul li {
            margin-bottom: 8px;
            color: #FFFFFF;
          }
          ul li strong {
            color: #FDAB17;
          }
          a {
            color: #71CBE9 !important;
            text-decoration: none;
            font-weight: bold;
          }
          .button-container {
            text-align: center;
            margin-top: 20px;
          }
          .button {
            display: inline-block;
            padding: 12px 24px;
            background-color: #FDAB17;
            color: #101B32 !important; /* Ensures correct text color */
            text-decoration: none;
            font-weight: bold;
            border-radius: 24px;
            border: 2px solid #FDAB17;
            transition: all 0.3s ease;
          }
          .button:hover {
            background-color: #101B32;
            color: #FDAB17 !important; /* Ensures hover text remains orange */
            border: 2px solid #FDAB17;
          }
          .footer {
            margin-top: 20px;
            text-align: center;
            font-size: 12px;
            color: #71CBE9;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <h1>New Message - Contact Form</h1>
          <div class="divider"></div>
          <p>Hello Lyra Logistics Team,</p>
          <p>A new message has been received through the contact form. Details are below:</p>
          <ul>
            <li><strong>Name:</strong> ${formData.name}</li>
            <li><strong>Email:</strong> <a href="mailto:${formData.email}">${formData.email}</a></li>
            <li><strong>Phone:</strong> <a href="tel:${formData.phoneNumber}">${formData.phoneNumber}</a></li>
            <li><strong>Company:</strong> ${formData.company}</li>
            <li><strong>Message:</strong> ${formData.message}</li>
          </ul>
          <p>Please review the message and get in touch with the sender.</p>
          <div class="button-container">
            <a href="mailto:${formData.email}" class="button">Reply to Message</a>
          </div>
          <div class="divider"></div>
          <div class="footer">
            &copy; 2025 Lyra Logistics. All rights reserved.
          </div>
        </div>
      </body>
      </html>
    `;
  };

  const handleSubmit = async () => {
    setLoading(true);
    if (!isFormValid()) {
      setReqFields(true);
      setToast({
        visible: true,
        message: "Please fill in all required fields.",
        type: "error",
      });
      setTimeout(
        () => setToast({ visible: false, message: "", type: "" }),
        5000,
      );
      setLoading(false);
      return;
    }

    if (!isChecked()) {
      setReqFields(true);
      setToast({
        visible: true,
        message: "Please accept the terms of service and privacy policy.",
        type: "error",
      });
      setTimeout(
        () => setToast({ visible: false, message: "", type: "" }),
        5000,
      );
      setLoading(false);
      return;
    }

    setReqFields(false);

    try {
      const createdAt = new Date(); // Use current date for createdAt

      // Save the contact form data to Firestore in the "mail" collection
      await createDocument("mail", {
        to: ["supportit@wersirius.com", "lazar@lyralogistics.com"],
        message: {
          subject: "New Message - Contact Form",
          html: generateEmailContent(formData),
          trackingSettings: {
            clickTracking: {
              enable: false,
              enableText: false,
            },
          },
        },
      });

      await createDocument("marketingConsents", {
        name: formData.name,
        termsAccept: formData.acceptTerms,
        privacyAccept: formData.acceptPrivacy,
        marketingAccept: formData.acceptMarketing,
        phoneNumber: formData.phoneNumber,
        email: formData.email,
        company: formData.company,
        consentGivenAt: createdAt,
      });
      //uncoment later for analytics
      // if (typeof window !== "undefined" && window.gtag) {
      //   window.gtag("event", "form_submission", {
      //     event_category: "Contact Form",
      //     event_label: "Contact Us - Home Page",
      //     value: 1, // Optional: can be used to quantify the event
      //   });
      // }

      setLoading(false);
      setToast({
        visible: true,
        type: "success",
        message: "Message submitted successfully!",
      });
      setFormData({
        name: "",
        phoneNumber: "",
        email: "",
        message: "",
        acceptTerms: false,
        acceptPrivacy: false,
        acceptMarketing: false,
      });
      setTimeout(
        () => setToast({ visible: false, type: "", message: "" }),
        5000,
      );
    } catch (error) {
      console.error("Error submitting message:", error);
      setToast({
        visible: true,
        type: "error",
        message: "Error submitting message.",
      });
      setLoading(false);
      setTimeout(
        () => setToast({ visible: false, type: "", message: "" }),
        5000,
      );
    }
  };

  const isFormValid = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^\+?\d{10,15}$/;

    return (
      formData.name &&
      formData.company &&
      formData.phoneNumber &&
      phoneRegex.test(formData.phoneNumber) &&
      formData.email &&
      emailRegex.test(formData.email) &&
      formData.message
    );
  };

  const isChecked = () => {
    return formData.acceptTerms && formData.acceptPrivacy;
  };

  return (
    <section className="bg-orangeWeb py-20 font-lato transition-all duration-300">
      <div className="mx-auto max-w-2xl px-4">
        {toast.visible && (
          <Toast className="fixed bottom-4 right-0 z-50 rounded-2xl border border-orangeWeb bg-oxfordBlue text-orangeWeb transition-all duration-300 dark:border-white dark:bg-oxfordBlue md:bottom-5 md:right-3">
            <FaUserCircle className="h-8 w-8 text-orangeWeb" />
            <div className="ml-3 font-lato text-sm font-bold text-white dark:text-blueGray">
              {toast.message}
            </div>
          </Toast>
        )}

        <div className="mb-8 text-center">
          <h2 className="mb-2 text-4xl font-bold text-oxfordBlue">
            Contact Us
          </h2>
          <p className="font-lato text-base font-bold text-oxfordBlue">
            Let's take the first step together!
          </p>
        </div>

        <form className="space-y-4">
          <div>
            <Label
              htmlFor="name"
              value="Name"
              className="mb-1 font-lato text-base font-bold text-oxfordBlue dark:text-oxfordBlue"
            />
            <TextInput
              id="name"
              type="text"
              autoComplete="true"
              placeholder="Enter your name"
              value={formData.name || ""}
              onChange={handleChange}
              theme={customTextInputTheme}
              className={`${reqFields ? "rounded-lg border border-conquellcot" : ""}`}
            />
          </div>

          <div>
            <Label
              htmlFor="email"
              value="Email"
              className="mb-1 font-lato text-base font-bold text-oxfordBlue dark:text-oxfordBlue"
            />
            <TextInput
              id="email"
              type="email"
              autoComplete="true"
              placeholder="Enter your email"
              value={formData.email || ""}
              onChange={handleChange}
              theme={customTextInputTheme}
              className={`${reqFields ? "rounded-lg border border-conquellcot" : ""}`}
            />
          </div>
          <div>
            <Label
              htmlFor="phoneNumber"
              value="Phone"
              className="mb-1 font-lato text-base font-bold text-oxfordBlue dark:text-oxfordBlue"
            />
            <TextInput
              id="phoneNumber"
              type="tel"
              placeholder="Enter your phone number"
              value={formData.phoneNumber || ""}
              onChange={handleChange}
              theme={customTextInputTheme}
              className={`${reqFields ? "rounded-lg border border-conquellcot" : ""}`}
            />
          </div>

          <div>
            <Label
              htmlFor="company"
              value="Company"
              className="mb-1 font-lato text-base font-bold text-oxfordBlue dark:text-oxfordBlue"
            />
            <TextInput
              id="company"
              type="text"
              autoComplete="true"
              placeholder="Enter your company name"
              value={formData.company || ""}
              onChange={handleChange}
              theme={customTextInputTheme}
              className={`${reqFields ? "rounded-lg border border-conquellcot" : ""}`}
            />
          </div>

          <div>
            <Label
              htmlFor="message"
              value="Message"
              className="mb-1 font-lato text-base font-bold text-oxfordBlue dark:text-oxfordBlue"
            />
            <Textarea
              id="message"
              rows={4}
              value={formData.message || ""}
              onChange={handleChange}
              theme={customTextareaTheme}
              className={`${reqFields ? "rounded-lg border border-conquellcot" : ""}`}
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center">
              <Checkbox
                id="acceptTerms"
                checked={formData.acceptTerms}
                onChange={handleChange}
                className={`${reqFields ? "border border-conquellcot" : ""} text-blueGray focus:ring-blueGray dark:bg-oxfordBlue`}
              />
              <Label
                htmlFor="acceptTerms"
                className="ml-2 font-lato text-sm font-bold text-oxfordBlue dark:text-oxfordBlue"
                value={
                  <Link
                    className="hover:text-blueGray hover:underline dark:hover:text-blueGray"
                    href={"/terms-of-service"}
                  >
                    Terms of Service (required)
                  </Link>
                }
              />
            </div>
            <div className="flex items-center">
              <Checkbox
                id="acceptPrivacy"
                checked={formData.acceptPrivacy}
                onChange={handleChange}
                className={`${reqFields ? "border border-conquellcot" : ""} text-blueGray focus:ring-blueGray dark:bg-oxfordBlue`}
              />
              <Label
                htmlFor="acceptPrivacy"
                className="ml-2 font-lato text-sm font-bold text-oxfordBlue dark:text-oxfordBlue"
                value={
                  <Link
                    className="hover:text-blueGray hover:underline dark:hover:text-blueGray"
                    href={"/privacy-policy"}
                  >
                    Privacy Policy (required)
                  </Link>
                }
              />
            </div>
            <div className="flex items-center">
              <Checkbox
                id="acceptMarketing"
                checked={formData.acceptMarketing}
                onChange={handleChange}
                className="text-blueGray focus:ring-blueGray dark:bg-oxfordBlue"
              />
              <Label
                htmlFor="acceptMarketing"
                className="ml-2 font-lato text-sm font-bold text-oxfordBlue dark:text-oxfordBlue"
                value="By checking this box, you agree to receive SMS messages about operational updates from Lyra Logistics Inc. Please refer to our privacy policy. You can reply STOP to opt-out at any time. Message and data rates may apply. 
  Messaging frequency may vary. Text HELP to +1 224-803-2959 for assistance."
              />
            </div>
          </div>

          <div className="pt-4 md:mx-auto md:flex md:justify-center">
            <MotionDiv>
              <Button
                as="span"
                className="group w-full cursor-pointer items-center rounded-lg bg-oxfordBlue font-lato text-bold text-white transition-all duration-300 hover:border hover:border-white hover:bg-orangeWeb disabled:bg-oxfordBlue/80 dark:bg-oxfordBlue dark:hover:bg-blueGray md:max-w-52"
                onClick={handleSubmit}
                disabled={loading}
              >
                <span className="flex flex-row items-center justify-center">
                  <span className="ml-3">Submit</span>
                  <MdArrowForward className="ml-1 mt-1 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </span>
              </Button>
            </MotionDiv>
          </div>
        </form>
      </div>
    </section>
  );
};

export default ContactFormSection;
