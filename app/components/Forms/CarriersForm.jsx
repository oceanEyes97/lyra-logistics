"use client";

import { useState } from "react";
import {
  TextInput,
  Label,
  Button,
  Checkbox,
  Toast,
  createTheme,
  ThemeProvider,
} from "flowbite-react";
import { FaUserCircle } from "react-icons/fa";
import { MdArrowForward } from "react-icons/md";
import { createDocument } from "@/app/firebase/config";
import MotionDiv from "../Animations/MotionDiv";
import Link from "next/link";

const carriersTheme = createTheme({
  textInput: {
    field: {
      base: "relative w-full font-lato",
      input: {
        base: "block w-full rounded-lg border-0 transition-colors  disabled:cursor-not-allowed disabled:opacity-50",
        sizes: { md: "p-2.5 text-sm" },
        colors: {
          gray: "bg-white dark:bg-white dark:text-oxford-blue border-white text-oxford-blue placeholder-oxford-blue/60 dark:placeholder-orange-web focus:border-blue-gray focus:ring-2 focus:ring-blue-gray ",
        },
        withAddon: { on: "rounded-lg", off: "rounded-lg" },
      },
    },
  },
  label: {
    root: {
      base: "mb-1 block font-lato text-base font-bold text-orange-web dark:text-orange-web",
    },
  },
  toast: {
    root: {
      base: "flex w-full max-w-md items-center gap-3 rounded-2xl border p-4 shadow",
    },
  },
});

export default function CarriersForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    country: "",
    mcNumber: "",
    phoneNumber: "",
    email: "",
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
        <title>New Message - Haul For Us Form</title>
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
          <h1>New Message - Haul For Us</h1>
          <div class="divider"></div>
          <p>Hello Lyra Logistics Team,</p>
          <p>A new message has been received through the haul for us form. Details are below:</p>
          <ul>
            <li><strong>Name:</strong> ${formData.firstName} ${formData.lastName} </li>
            <li><strong>Country:</strong> ${formData.country}</li>
            <li><strong>MC Number:</strong> ${formData.mcNumber}</li>
            <li><strong>Email:</strong> <a href="mailto:${formData.email}">${formData.email}</a></li>
            <li><strong>Phone:</strong> <a href="tel:${formData.phoneNumber}">${formData.phoneNumber}</a></li>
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
          subject: "New Message - Haul For Us Form",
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
        firstName: formData.firstName,
        lasttName: formData.lastName,
        phoneNumber: formData.phoneNumber,
        termsAccept: formData.acceptTerms,
        privacyAccept: formData.acceptPrivacy,
        marketingAccept: formData.acceptMarketing,
        email: formData.email,
        consentGivenAt: createdAt,
      });

      //uncoment later for analytics
      // if (typeof window !== "undefined" && window.gtag) {
      //   window.gtag("event", "form_submission", {
      //     event_category: "Contact Form",
      //     event_label: "Contact Us - Contact Page",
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
        firstName: "",
        lastName: "",
        country: "",
        mcNumber: "",
        phoneNumber: "",
        email: "",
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
      formData.firstName &&
      formData.lastName &&
      formData.country &&
      formData.mcNumber &&
      formData.phoneNumber &&
      phoneRegex.test(formData.phoneNumber) &&
      formData.email &&
      emailRegex.test(formData.email)
    );
  };

  const isChecked = () => {
    return formData.acceptTerms && formData.acceptPrivacy;
  };

  return (
    <ThemeProvider theme={carriersTheme}>
      <section className="bg-oxford-blue font-lato py-40 transition-all duration-500">
        <section className="mx-auto max-w-2xl px-4">
          {toast.visible && (
            <Toast className="border-orange-web bg-oxford-blue dark:bg-oxford-blue text-orange-web dark:border-orange-web fixed right-0 bottom-4 z-50 rounded-2xl border transition-all duration-300 md:right-3 md:bottom-5">
              <FaUserCircle className="text-orange-web h-8 w-8" />
              <section className="dark:text-blue-gray ml-3 text-sm font-bold text-white">
                {toast.message}
              </section>
            </Toast>
          )}

          <section className="mb-8 text-center">
            <h1 className="text-h3 text-orange-web md:text-h2 lg:text-h1 mb-6 font-black">
              Haul for us
            </h1>
            <p className="text-orange-web text-base font-bold">
              Fill out the form, and lets find out together how
            </p>
          </section>

          <form className="space-y-4">
            <section>
              <Label
                className="font-lato text-orange-web dark:text-orange-web mb-1 block text-base font-bold"
                htmlFor="firstName"
              >
                First Name (required)
              </Label>
              <TextInput
                id="firstName"
                type="text"
                autoComplete="true"
                placeholder="Enter your First name"
                value={formData.firstName}
                onChange={handleChange}
                color="gray"
                sizing="md"
                className={
                  reqFields ? "border-conquellcot rounded-lg border-2" : ""
                }
              />
            </section>

            <section>
              <Label
                className="font-lato text-orange-web dark:text-orange-web mb-1 block text-base font-bold"
                htmlFor="lastName"
              >
                Last Name (required)
              </Label>
              <TextInput
                id="lastName"
                type="text"
                autoComplete="true"
                placeholder="Enter your Last name"
                value={formData.lastName}
                onChange={handleChange}
                color="gray"
                sizing="md"
                className={
                  reqFields ? "border-conquellcot rounded-lg border-2" : ""
                }
              />
            </section>

            <section>
              <Label
                className="font-lato text-orange-web dark:text-orange-web mb-1 block text-base font-bold"
                htmlFor="country"
              >
                Country (required)
              </Label>
              <TextInput
                id="country"
                type="text"
                autoComplete="true"
                placeholder="Enter your Country"
                value={formData.country}
                onChange={handleChange}
                color="gray"
                sizing="md"
                className={
                  reqFields ? "border-conquellcot rounded-lg border-2" : ""
                }
              />
            </section>

            <section>
              <Label
                className="font-lato text-orange-web dark:text-orange-web mb-1 block text-base font-bold"
                htmlFor="mcNumber"
              >
                MC number (required)
              </Label>
              <TextInput
                id="mcNumber"
                type="text"
                autoComplete="true"
                placeholder="Enter your MC Number"
                value={formData.mcNumber}
                onChange={handleChange}
                color="gray"
                sizing="md"
                className={
                  reqFields ? "border-conquellcot rounded-lg border-2" : ""
                }
              />
            </section>

            <section>
              <Label
                className="font-lato text-orange-web dark:text-orange-web mb-1 block text-base font-bold"
                htmlFor="email"
              >
                Email (required)
              </Label>
              <TextInput
                id="email"
                type="email"
                autoComplete="true"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                color="gray"
                sizing="md"
                className={
                  reqFields ? "border-conquellcot rounded-lg border-2" : ""
                }
              />
            </section>

            <section>
              <Label
                className="font-lato text-orange-web dark:text-orange-web mb-1 block text-base font-bold"
                htmlFor="phoneNumber"
              >
                Phone (required)
              </Label>
              <TextInput
                id="phoneNumber"
                type="tel"
                placeholder="Enter your phone number"
                value={formData.phoneNumber}
                onChange={handleChange}
                color="gray"
                sizing="md"
                className={
                  reqFields ? "border-conquellcot rounded-lg border-2" : ""
                }
              />
            </section>

            <section className="space-y-2">
              <section className="flex items-center">
                <Checkbox
                  id="acceptTerms"
                  checked={formData.acceptTerms}
                  onChange={handleChange}
                  className={`border-blue-gray/40 dark:bg-oxford-blue checked:bg-blue-gray! focus:ring-blue-gray h-4 w-4 rounded-sm bg-white ${reqFields ? "border-conquellcot dark:border-conquellcot border-2" : ""}`}
                />
                <Label
                  className="font-lato text-orange-web dark:text-orange-web mb-1 ml-2 block text-base font-bold"
                  htmlFor="acceptTerms"
                >
                  <Link
                    className="hover:text-blue-gray hover:underline"
                    href="/terms-of-service"
                  >
                    Terms of Service (required)
                  </Link>
                </Label>
              </section>

              <section className="flex items-center">
                <Checkbox
                  id="acceptPrivacy"
                  checked={formData.acceptPrivacy}
                  onChange={handleChange}
                  className={`dark:bg-oxford-blue checked:bg-blue-gray! focus:ring-blue-gray h-4 w-4 rounded-sm bg-white ${reqFields ? "border-conquellcot dark:border-conquellcot border-2" : ""}`}
                />
                <Label
                  htmlFor="acceptPrivacy"
                  className="font-lato text-orange-web dark:text-orange-web mb-1 ml-2 block text-base font-bold"
                >
                  <Link
                    className="hover:text-blue-gray hover:underline"
                    href="/privacy-policy"
                  >
                    Privacy Policy (required)
                  </Link>
                </Label>
              </section>

              <section className="flex items-center gap-3">
                <Checkbox
                  id="acceptMarketing"
                  className={`border-blue-gray/40 dark:bg-oxford-blue checked:bg-blue-gray! focus:ring-blue-gray h-4 w-4 rounded-sm bg-white`}
                  checked={formData.acceptMarketing}
                  onChange={handleChange}
                />
                <Label
                  htmlFor="acceptMarketing"
                  className="font-lato text-orange-web dark:text-orange-web mb-1 flex-1 text-base font-bold"
                >
                  By checking this box, you agree to receive SMS messages about
                  operational updates from Lyra Logistics Inc. Please refer to
                  our privacy policy. You can reply STOP to opt-out at any time.
                  Message and data rates may apply. Messaging frequency may
                  vary. Text HELP to +1 224-803-2959 for assistance.
                </Label>
              </section>
            </section>

            <section className="pt-4 md:mx-auto md:flex md:justify-center">
              <MotionDiv>
                <Button
                  as="span"
                  className="group bg-orange-web hover:bg-blue-gray dark:bg-orange-web dark:hover:bg-blue-gray w-full cursor-pointer items-center rounded-lg text-white transition-all duration-300 hover:border hover:border-white md:max-w-52"
                  onClick={handleSubmit}
                  disabled={loading}
                >
                  <span className="flex flex-row items-center justify-center">
                    <span className="ml-3">Submit</span>
                    <MdArrowForward className="mt-1 ml-1 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  </span>
                </Button>
              </MotionDiv>
            </section>
          </form>
        </section>
      </section>
    </ThemeProvider>
  );
}
