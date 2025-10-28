"use client";

import { useState } from "react";
import {
  ThemeProvider,
  createTheme,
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

// Flowbite v4 theme (only the bits we need)
// local theme only for this form
const formTheme = createTheme({
  textInput: {
    field: {
      base: "relative w-full font-lato",
      input: {
        base: "block w-full rounded-lg border-0 transition-colors disabled:cursor-not-allowed disabled:opacity-50",
        sizes: { md: "p-2.5 text-sm" },
        colors: {
          gray: "bg-white dark:bg-white border-white text-oxford-blue placeholder-oxford-blue/60 dark:text-oxford-blue focus:border-blue-gray focus:ring-2 focus:ring-blue-gray ",
        },
        withAddon: { on: "rounded-lg", off: "rounded-lg" },
      },
    },
  },
  textarea: {
    base: "block w-full border-0 rounded-lg  font-lato transition-colors disabled:cursor-not-allowed disabled:opacity-50",
    colors: {
      gray: "bg-white dark:bg-white border-white text-oxford-blue dark:text-oxford-blue placeholder-oxford-blue/60 focus:border-blue-gray focus:ring-2 focus:ring-blue-gray",
    },
  },

  label: {
    root: {
      base: "mb-1 block font-lato text-base font-bold text-oxford-blue dark:text-oxford-blue!",
    },
  },
  button: {
    base: "rounded-lg font-lato  focus:outline-none",
    color: {
      // use color="dark"
      dark: "bg-oxford-blue hover:bg-blue-gray text-white enabled:hover:bg-blue-gray enabled:hover:text-white",
    },
    size: { md: "px-4 py-2 text-sm" },
  },
  toast: {
    root: {
      base: "flex w-full max-w-md items-center gap-3 rounded-2xl border p-4 shadow",
    },
  },
});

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
    setFormData((prev) => ({
      ...prev,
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
      const createdAt = new Date();

      await createDocument("mail", {
        to: ["supportit@wersirius.com", "lazar@lyralogistics.com"],
        message: {
          subject: "New Message - Contact Form",
          html: generateEmailContent(formData),
          trackingSettings: {
            clickTracking: { enable: false, enableText: false },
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
        company: "",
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

  const isChecked = () => formData.acceptTerms && formData.acceptPrivacy;

  return (
    <ThemeProvider theme={formTheme}>
      <section className="bg-orange-web font-lato py-20 transition-all duration-300">
        <div className="mx-auto max-w-2xl px-4">
          {toast.visible && (
            <Toast className="border-orange-web bg-oxford-blue dark:bg-oxford-blue text-orange-web fixed right-0 bottom-4 z-50 border md:right-3 md:bottom-5">
              <FaUserCircle className="text-orange-web h-8 w-8" />
              <div className="ml-1 text-sm font-bold text-white">
                {toast.message}
              </div>
            </Toast>
          )}

          <div className="mb-8 text-center">
            <h2 className="text-oxford-blue mb-2 text-4xl font-bold">
              Contact Us
            </h2>
            <p className="text-oxford-blue text-base font-bold">
              Let's take the first step together!
            </p>
          </div>

          <form className="space-y-4">
            <div>
              <Label htmlFor="name">Name</Label>
              <TextInput
                id="name"
                type="text"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                sizing="md"
                className={
                  reqFields ? "border-conquellcot rounded-xl border-2" : ""
                }
              />
            </div>

            <div>
              <Label htmlFor="email">Email</Label>
              <TextInput
                id="email"
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                color="gray"
                sizing="md"
                className={
                  reqFields
                    ? "border-conquellcot dark:border-conquellcot rounded-xl border-2"
                    : ""
                }
              />
            </div>

            <div>
              <Label htmlFor="phoneNumber">Phone</Label>
              <TextInput
                id="phoneNumber"
                type="tel"
                placeholder="Enter your phone number"
                value={formData.phoneNumber}
                onChange={handleChange}
                color="gray"
                sizing="md"
                className={
                  reqFields
                    ? "border-conquellcot dark:border-conquellcot rounded-xl border-2"
                    : ""
                }
              />
            </div>

            <div>
              <Label htmlFor="company">Company</Label>
              <TextInput
                id="company"
                type="text"
                placeholder="Enter your company name"
                value={formData.company}
                onChange={handleChange}
                color="gray"
                sizing="md"
                className={
                  reqFields ? "border-conquellcot rounded-xl border-2" : ""
                }
              />
            </div>

            <div>
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                color="gray"
                className={
                  reqFields
                    ? "border-conquellcot dark:border-conquellcot border-2"
                    : ""
                }
              />
            </div>

            <div className="space-y-3">
              {/* Terms */}
              <div className="flex items-center">
                <Checkbox
                  id="acceptTerms"
                  checked={formData.acceptTerms}
                  onChange={handleChange}
                  color="gray"
                  className={`border-blue-gray/40 dark:bg-oxford-blue checked:bg-blue-gray! focus:ring-blue-gray" h-4 w-4 rounded-sm bg-white ${reqFields ? "border-conquellcot dark:border-conquellcot border-2" : ""}`}
                />
                <Label htmlFor="acceptTerms" className="ml-2 text-sm font-bold">
                  <Link
                    href="/terms-of-service"
                    className="hover:text-blue-gray hover:underline"
                  >
                    Terms of Service (required)
                  </Link>
                </Label>
              </div>

              {/* Privacy */}
              <div className="flex items-center">
                <Checkbox
                  id="acceptPrivacy"
                  checked={formData.acceptPrivacy}
                  onChange={handleChange}
                  color="gray"
                  className={`className="h-4 border-blue-gray/40 dark:bg-oxford-blue checked:bg-blue-gray! focus:ring-blue-gray" w-4 rounded-sm bg-white ${reqFields ? "border-conquellcot dark:border-conquellcot border-2" : ""}`}
                />
                <Label
                  htmlFor="acceptPrivacy"
                  className="ml-2 text-sm font-bold"
                >
                  <Link
                    href="/privacy-policy"
                    className="hover:text-blue-gray hover:underline"
                  >
                    Privacy Policy (required)
                  </Link>
                </Label>
              </div>

              {/* Marketing (long text) */}
              <div className="flex items-start gap-3">
                <Checkbox
                  id="acceptMarketing"
                  checked={formData.acceptMarketing}
                  onChange={handleChange}
                  color="gray"
                  className="border-blue-gray/40 dark:bg-oxford-blue focus:ring-blue-gray checked:bg-blue-gray! h-4 w-4 rounded-sm bg-white"
                />
                <Label
                  htmlFor="acceptMarketing"
                  className="flex-1 text-sm leading-6 font-normal"
                >
                  By checking this box, you agree to receive SMS messages about
                  operational updates from Lyra Logistics Inc. You can reply
                  STOP to opt-out at any time. Message and data rates may apply.
                  Messaging frequency may vary. Text HELP to +1 224-803-2959 for
                  assistance.
                </Label>
              </div>
            </div>

            <div className="pt-4 md:mx-auto md:flex md:justify-center">
              <MotionDiv>
                <Button
                  color="dark"
                  onClick={handleSubmit}
                  disabled={loading}
                  className="group w-full cursor-pointer md:max-w-52"
                >
                  <span className="flex items-center justify-center">
                    <span className="ml-3">Submit</span>
                    <MdArrowForward className="mt-0.5 ml-1 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  </span>
                </Button>
              </MotionDiv>
            </div>
          </form>
        </div>
      </section>
    </ThemeProvider>
  );
};

export default ContactFormSection;
