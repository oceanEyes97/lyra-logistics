"use client";

import { useState } from "react";
import {
  TextInput,
  Textarea,
  Label,
  Button,
  Checkbox,
  Toast,
  Select,
} from "flowbite-react";
import { FaUserCircle } from "react-icons/fa";
import { MdArrowForward } from "react-icons/md";
import { createDocument } from "@/app/firebase/config";
import MotionDiv from "../Animations/MotionDiv";
import Link from "next/link";
import LyraDatePicker from "../Calender/LyraDatePicker";
import dayjs from "dayjs";

const customTextInputTheme = {
  field: {
    base: "relative w-full font-lato",
    input: {
      base: "block w-full border disabled:cursor-not-allowed disabled:opacity-50",
      sizes: {
        md: "p-2.5 text-sm",
      },
      colors: {
        gray: "bg-white border-white text-oxford-blue placeholder-oxford-blue/60 focus:border-blue-gray focus:ring-blue-gray",
      },
      withAddon: {
        on: "rounded-lg",
        off: "rounded-lg",
      },
    },
  },
};
const customSelectTheme = {
  base: "flex w-full rounded-lg focus:outline-hidden focus:ring-2 font-lato", // Remove padding from the base
  field: {
    base: "relative w-full",
    icon: {
      base: "absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-darkPurple dark:text-darkYellow",
      svg: "h-5 w-5",
    },
    select: {
      base: "block w-full border border-gray-300 bg-gray-50 text-oxford-blue placeholder-text-oxfordBlue focus:ring-blugray dark:text-oxford-blue dark:placeholder-text-oxfordBlue  dark:focus:ring-blugray rounded-lg",
      withIcon: {
        on: "pl-10", // Ensure padding on the left to account for the icon
        off: "",
      },
      withAddon: {
        on: "rounded-r-lg",
        off: "rounded-lg",
      },
      withShadow: {
        on: "shadow-xs dark:shadow-sm-light",
        off: "",
      },
      sizes: {
        sm: "p-2 text-sm",
        md: "p-2.5 text-sm", // Match the padding size with other input components
        lg: "p-4 text-lg",
      },
      colors: {
        gray: "border-gray-300 bg-gray-50 text-oxford-blue focus:border-blue-gray dark:border-oxfordblue dark:bg-white dark:text-oxford-blue dark:placeholder-oxfordblue dark:focus:border-blue-gray",
        info: "border-cyan-500 bg-cyan-50 text-cyan-900 placeholder-cyan-700 focus:border-cyan-500 focus:ring-cyan-500 dark:border-cyan-400 dark:bg-cyan-100 dark:focus:border-cyan-500 dark:focus:ring-cyan-500",
        failure:
          "border-red-500 bg-red-50 text-red-900 placeholder-red-700 focus:border-red-500 focus:ring-red-500 dark:border-red-400 dark:bg-red-100 dark:focus:border-red-500 dark:focus:ring-red-500",
        warning:
          "border-yellow-500 bg-yellow-50 text-yellow-900 placeholder-yellow-700 focus:border-yellow-500 focus:ring-yellow-500 dark:border-yellow-400 dark:bg-yellow-100 dark:focus:border-yellow-500 dark:focus:ring-yellow-500",
        success:
          "border-green-500 bg-green-50 text-green-900 placeholder-green-700 focus:border-green-500 focus:ring-green-500 dark:border-green-400 dark:bg-green-100 dark:focus:border-green-500 dark:focus:ring-green-500",
      },
    },
  },
};

const customTextareaTheme = {
  base: "block w-full border rounded-lg disabled:cursor-not-allowed disabled:opacity-50 font-lato",
  colors: {
    gray: "bg-white border-white text-oxford-blue placeholder-oxford-blue/60 focus:border-blue-gray focus:ring-blue-gray",
  },
};

export default function ShippersForm() {
  const [formData, setFormData] = useState({
    company: "",
    typeOfService: "",
    pickupLocation: "",
    deliveryLocation: "",
    pickupDate: "",
    email: "",
    subject: "",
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
        <title>New Message - Ship With Us</title>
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
          <h1>New Message - Ship With Us</h1>
          <div class="divider"></div>
          <p>Hello Lyra Logistics Team,</p>
          <p>A new message has been received through the ship with us form. Details are below:</p>
          <ul>
            <li><strong>Company:</strong> ${formData.company}</li>
            <li><strong>Type of Service:</strong> ${formData.typeOfService}</li>
            <li><strong>Pickup Location:</strong> ${formData.pickupLocation}</li>
            <li><strong>Delivery Location:</strong> ${formData.deliveryLocation}</li>
            <li><strong>Pickup Date:</strong> ${formData.pickupDate}</li>
            <li><strong>Email:</strong> <a href="mailto:${formData.email}">${formData.email}</a></li>
            <li><strong>Subject:</strong> ${formData.subject}</li>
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
      const formattedPickupDate = formData.pickupDate;
      // Save the contact form data to Firestore in the "mail" collection
      await createDocument("mail", {
        to: ["supportit@wersirius.com", "lazar@lyralogistics.com"],
        message: {
          subject: formData.subject || "New Message - Ship With Us",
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
        company: formData.company,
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
        company: "",
        typeOfService: "",
        pickupLocation: "",
        deliveryLocation: "",
        pickupDate: "",
        email: "",
        subject: "",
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

    return (
      formData.company &&
      formData.typeOfService &&
      formData.pickupLocation &&
      formData.deliveryLocation &&
      formData.pickupDate &&
      formData.subject &&
      formData.email &&
      emailRegex.test(formData.email) &&
      formData.message
    );
  };

  const isChecked = () => {
    return formData.acceptTerms && formData.acceptPrivacy;
  };

  return (
    <section className="bg-orange-web py-20 font-lato transition-all duration-300">
      <div className="mx-auto max-w-2xl px-4">
        {toast.visible && (
          <Toast className="fixed bottom-4 right-0 z-50 rounded-2xl border border-orange-web bg-oxford-blue text-orange-web transition-all duration-300 dark:border-white dark:bg-oxford-blue md:bottom-5 md:right-3">
            <FaUserCircle className="h-8 w-8 text-orange-web" />
            <div className="ml-3 font-lato text-sm font-bold text-white dark:text-blue-gray">
              {toast.message}
            </div>
          </Toast>
        )}

        <div className="mb-8 text-center">
          <h2 className="mb-6 text-h3 font-black text-oxford-blue md:text-h2 lg:text-h1">
            Ship With Us
          </h2>
          <p className="font-lato text-base font-bold text-oxford-blue">
            Please, fill in your information
          </p>
        </div>

        <form className="space-y-4">
          <div>
            <Label
              htmlFor="company"
              value="Company (required)"
              className="mb-1 font-lato text-base font-bold text-oxford-blue dark:text-oxford-blue"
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
              className="font-lato font-bold text-oxford-blue dark:text-oxford-blue"
              value="Type of Service (required)"
            />
            <Select
              theme={customSelectTheme}
              id="typeOfService"
              className={`${reqFields ? "rounded-lg border border-conquellcot" : ""}`}
              value={formData.typeOfService}
              onChange={handleChange}
            >
              <option value="" defaultChecked>
                Select Service
              </option>
              <option value="Full Truckload">Full Truckload</option>
              <option value="Intermodal">Intermodal</option>
              <option value="Less-Than-Truckload">Less-Than-Truckload</option>
              <option value="Specialized">Specialized</option>
            </Select>
          </div>
          <div>
            <Label
              htmlFor="pickupLocation"
              value="Pickup location (required)"
              className="mb-1 font-lato text-base font-bold text-oxford-blue dark:text-oxford-blue"
            />
            <TextInput
              id="pickupLocation"
              type="text"
              autoComplete="true"
              placeholder="Enter your Pickup location"
              value={formData.pickupLocation || ""}
              onChange={handleChange}
              theme={customTextInputTheme}
              className={`${reqFields ? "rounded-lg border border-conquellcot" : ""}`}
            />
          </div>
          <div>
            <Label
              htmlFor="deliveryLocation"
              value="Delivery location (required)"
              className="mb-1 font-lato text-base font-bold text-oxford-blue dark:text-oxford-blue"
            />
            <TextInput
              id="deliveryLocation"
              type="text"
              autoComplete="true"
              placeholder="Enter your Delivery location"
              value={formData.deliveryLocation || ""}
              onChange={handleChange}
              theme={customTextInputTheme}
              className={`${reqFields ? "rounded-lg border border-conquellcot" : ""}`}
            />
          </div>
          <div>
            <Label
              className="font-lato font-bold text-oxford-blue dark:text-oxford-blue"
              value="Pickup Date (required)"
            />
            <LyraDatePicker
              selectedDate={formData.pickupDate}
              onChange={(date) =>
                setFormData({
                  ...formData,
                  pickupDate: dayjs(date).format("MM-DD-YYYY"),
                })
              }
              required={reqFields}
            />
          </div>
          <div>
            <Label
              htmlFor="email"
              value="Email (required)"
              className="mb-1 font-lato text-base font-bold text-oxford-blue dark:text-oxford-blue"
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
              htmlFor="subject"
              value="Subject (required)"
              className="mb-1 font-lato text-base font-bold text-oxford-blue dark:text-oxford-blue"
            />
            <TextInput
              id="subject"
              type="text"
              autoComplete="true"
              placeholder="Enter subject"
              value={formData.subject || ""}
              onChange={handleChange}
              theme={customTextInputTheme}
              className={`${reqFields ? "rounded-lg border border-conquellcot" : ""}`}
            />
          </div>
          <div>
            <Label
              htmlFor="message"
              value="Message (required)"
              className="mb-1 font-lato text-base font-bold text-oxford-blue dark:text-oxford-blue"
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
                className={`${reqFields ? "border border-conquellcot" : ""} text-blue-gray focus:ring-blue-gray dark:bg-oxford-blue`}
              />
              <Label
                htmlFor="acceptTerms"
                className="ml-2 font-lato text-sm font-bold text-oxford-blue dark:text-oxford-blue"
                value={
                  <Link
                    className="hover:text-blue-gray hover:underline dark:hover:text-blue-gray"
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
                className={`${reqFields ? "border border-conquellcot" : ""} text-blue-gray focus:ring-blue-gray dark:bg-oxford-blue`}
              />
              <Label
                htmlFor="acceptPrivacy"
                className="ml-2 font-lato text-sm font-bold text-oxford-blue dark:text-oxford-blue"
                value={
                  <Link
                    className="hover:text-blue-gray hover:underline dark:hover:text-blue-gray"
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
                className="text-blue-gray focus:ring-blue-gray dark:bg-oxford-blue"
              />
              <Label
                htmlFor="acceptMarketing"
                className="ml-2 font-lato text-sm font-bold text-oxford-blue dark:text-oxford-blue"
                value="By checking this box, you agree to receive SMS messages about operational updates from Lyra Logistics Inc. Please refer to our privacy policy. You can reply STOP to opt-out at any time. Message and data rates may apply. 
  Messaging frequency may vary. Text HELP to +1 224-803-2959 for assistance."
              />
            </div>
          </div>

          <div className="pt-4 md:mx-auto md:flex md:justify-center">
            <MotionDiv>
              <Button
                as="span"
                className="group w-full cursor-pointer items-center rounded-lg bg-oxford-blue font-lato text-bold text-white transition-all duration-300 hover:border hover:border-white hover:bg-orange-web disabled:bg-oxford-blue/80 dark:bg-oxford-blue dark:hover:bg-blue-gray md:max-w-52"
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
}
