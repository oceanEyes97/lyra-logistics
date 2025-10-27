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
  createTheme,
  ThemeProvider,
} from "flowbite-react";
import { FaUserCircle } from "react-icons/fa";
import { MdArrowForward } from "react-icons/md";
import { createDocument } from "@/app/firebase/config";
import MotionDiv from "../Animations/MotionDiv";
import Link from "next/link";
import LyraDatePicker from "../Calender/LyraDatePicker";
import dayjs from "dayjs";

// local theme for THIS form only
const shippersFormTheme = createTheme({
  textInput: {
    field: {
      base: "relative w-full font-lato",
      input: {
        base: "block w-full rounded-lg border-0 transition-colors disabled:cursor-not-allowed disabled:opacity-50",
        sizes: { md: "p-2.5 text-sm" },
        colors: {
          // use: color="gray"
          gray:
            "bg-white dark:bg-white border-white " +
            "text-oxford-blue dark:text-oxford-blue " +
            "placeholder-oxford-blue/60 " +
            "focus:border-blue-gray focus:ring-2 focus:ring-blue-gray",
        },
        withAddon: { on: "rounded-lg", off: "rounded-lg" },
      },
    },
  },

  textarea: {
    base: "block w-full rounded-lg border-0 font-lato transition-colors disabled:cursor-not-allowed disabled:opacity-50",
    colors: {
      // use: color="gray"
      gray:
        "bg-white dark:bg-white border-white " +
        "text-oxford-blue dark:text-oxford-blue " +
        "placeholder-oxford-blue/60 " +
        "focus:border-blue-gray focus:ring-2 focus:ring-blue-gray",
    },
  },

  select: {
    base: "relative w-full font-lato",
    field: {
      base: "relative w-full",
      icon: {
        base: "pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-oxford-blue",
        svg: "h-5 w-5",
      },
      select: {
        base: "block w-full rounded-lg border-0 transition-colors disabled:cursor-not-allowed disabled:opacity-50",
        withIcon: { on: "pl-10", off: "" },
        withAddon: { on: "rounded-r-lg", off: "rounded-lg" },
        withShadow: { on: "shadow-xs dark:shadow-sm-light", off: "" },
        sizes: { md: "p-2.5 text-sm", sm: "p-2 text-sm", lg: "p-4 text-lg" },
        colors: {
          gray:
            "bg-white dark:bg-white text-oxford-blue dark:text-oxford-blue " +
            "placeholder-oxford-blue/60 focus:ring-2 focus:ring-blue-gray",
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
  },
  label: {
    root: {
      base: "mb-1 block font-lato text-base font-bold text-oxford-blue dark:text-oxford-blue!",
    },
  },
  button: {
    base: "rounded-lg font-lato focus:outline-none",
    color: {
      dark: "bg-oxford-blue text-white enabled:hover:bg-orange-web enabled:hover:text-oxford-blue",
    },
    size: { md: "px-4 py-2 text-sm" },
  },

  toast: {
    root: {
      base: "flex w-full max-w-md items-center gap-3 rounded-2xl border p-4 shadow",
    },
  },
});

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
    <ThemeProvider theme={shippersFormTheme}>
      <section className="bg-orange-web font-lato py-20 transition-all duration-300">
        <div className="mx-auto max-w-2xl px-4">
          {toast.visible && (
            <Toast className="border-orange-web bg-oxford-blue text-orange-web fixed right-0 bottom-4 z-50 border md:right-3 md:bottom-5">
              <FaUserCircle className="text-orange-web h-8 w-8" />
              <div className="ml-3 text-sm font-bold text-white">
                {toast.message}
              </div>
            </Toast>
          )}

          <div className="mb-8 text-center">
            <h2 className="text-oxford-blue text-h3 md:text-h2 lg:text-h1 mb-6 font-black">
              Ship With Us
            </h2>
            <p className="text-oxford-blue text-base font-bold">
              Please, fill in your information
            </p>
          </div>

          <form className="space-y-4">
            {/* Company */}
            <div>
              <Label htmlFor="company">Company (required)</Label>
              <TextInput
                id="company"
                type="text"
                placeholder="Enter your company name"
                value={formData.company}
                onChange={handleChange}
                color="gray"
                sizing="md"
                className={
                  reqFields ? "border-conquellcot rounded-lg border-2" : ""
                }
              />
            </div>

            {/* Type of Service */}
            <div>
              <Label>Type of Service (required)</Label>
              <Select
                id="typeOfService"
                value={formData.typeOfService}
                onChange={handleChange}
                color="gray"
                className={
                  reqFields ? "border-conquellcot rounded-lg border-2" : ""
                }
              >
                <option value="">Select Service</option>
                <option value="Full Truckload">Full Truckload</option>
                <option value="Intermodal">Intermodal</option>
                <option value="Less-Than-Truckload">Less-Than-Truckload</option>
                <option value="Specialized">Specialized</option>
              </Select>
            </div>

            {/* Pickup & Delivery */}
            <div>
              <Label htmlFor="pickupLocation">Pickup location (required)</Label>
              <TextInput
                id="pickupLocation"
                type="text"
                placeholder="Enter your Pickup location"
                value={formData.pickupLocation}
                onChange={handleChange}
                color="gray"
                sizing="md"
                className={
                  reqFields ? "border-conquellcot rounded-lg border-2" : ""
                }
              />
            </div>

            <div>
              <Label htmlFor="deliveryLocation">
                Delivery location (required)
              </Label>
              <TextInput
                id="deliveryLocation"
                type="text"
                placeholder="Enter your Delivery location"
                value={formData.deliveryLocation}
                onChange={handleChange}
                color="gray"
                sizing="md"
                className={
                  reqFields ? "border-conquellcot rounded-lg border-2" : ""
                }
              />
            </div>

            {/* Pickup Date */}
            <div>
              <Label>Pickup Date (required)</Label>
              <LyraDatePicker
                selectedDate={formData.pickupDate}
                onChange={(date) =>
                  setFormData((prev) => ({
                    ...prev,
                    pickupDate: dayjs(date).format("MM-DD-YYYY"),
                  }))
                }
                required={reqFields}
              />
            </div>

            {/* Email & Subject */}
            <div>
              <Label htmlFor="email">Email (required)</Label>
              <TextInput
                id="email"
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                color="gray"
                sizing="md"
                className={
                  reqFields ? "border-conquellcot rounded-lg border-2" : ""
                }
              />
            </div>

            <div>
              <Label htmlFor="subject">Subject (required)</Label>
              <TextInput
                id="subject"
                type="text"
                placeholder="Enter subject"
                value={formData.subject}
                onChange={handleChange}
                color="gray"
                sizing="md"
                className={
                  reqFields ? "border-conquellcot rounded-lg border-2" : ""
                }
              />
            </div>

            {/* Message */}
            <div>
              <Label htmlFor="message">Message (required)</Label>
              <Textarea
                id="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                color="gray"
                className={
                  reqFields
                    ? "border-conquellcot dark:border-conquellcot rounded-lg border-2"
                    : ""
                }
              />
            </div>

            {/* Consents */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Checkbox
                  id="acceptTerms"
                  className={`border-blue-gray/40 dark:bg-oxford-blue checked:bg-blue-gray! focus:ring-blue-gray h-4 w-4 rounded-sm bg-white ${reqFields ? "border-conquellcot dark:border-conquellcot border-2" : ""}`}
                  checked={formData.acceptTerms}
                  onChange={handleChange}
                />
                <Label htmlFor="acceptTerms" className="mb-0 text-sm font-bold">
                  <Link
                    href="/terms-of-service"
                    className="hover:text-blue-gray hover:underline"
                  >
                    Terms of Service (required)
                  </Link>
                </Label>
              </div>

              <div className="flex items-center gap-3">
                <Checkbox
                  id="acceptPrivacy"
                  className={`border-blue-gray/40 dark:bg-oxford-blue checked:bg-blue-gray! focus:ring-blue-gray h-4 w-4 rounded-sm bg-white ${reqFields ? "border-conquellcot dark:border-conquellcot border-2" : ""}`}
                  checked={formData.acceptPrivacy}
                  onChange={handleChange}
                />
                <Label
                  htmlFor="acceptPrivacy"
                  className="mb-0 text-sm font-bold"
                >
                  <Link
                    href="/privacy-policy"
                    className="hover:text-blue-gray hover:underline"
                  >
                    Privacy Policy (required)
                  </Link>
                </Label>
              </div>

              <div className="flex items-start gap-3">
                <Checkbox
                  id="acceptMarketing"
                  checked={formData.acceptMarketing}
                  onChange={handleChange}
                  className={`border-blue-gray/40 dark:bg-oxford-blue checked:bg-blue-gray! focus:ring-blue-gray h-4 w-4 rounded-sm bg-white`}
                />
                <Label
                  htmlFor="acceptMarketing"
                  className="mb-0 flex-1 text-sm leading-6 font-bold"
                >
                  By checking this box, you agree to receive SMS messages about
                  operational updates from Lyra Logistics Inc. You can reply
                  STOP to opt-out at any time. Message and data rates may apply.
                  Messaging frequency may vary. Text HELP to +1 224-803-2959 for
                  assistance.
                </Label>
              </div>
            </div>

            {/* Submit */}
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
}
