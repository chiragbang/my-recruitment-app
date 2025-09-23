"use client";
import React, { useEffect, useState } from "react";
import { Input, Button, Spin, notification, Select } from "antd";
import { motion, AnimatePresence } from "framer-motion";
import {
  UserOutlined,
  EditOutlined,
  LogoutOutlined,
} from "@ant-design/icons";
import Image from "next/image";

interface Education {
  degree: string;
  institution: string;
  yearOfCompletion: number;
}
interface User {
  email: string;
  name?: string;
  bio?: string;
  skills?: string[];
  experience?: number;
  education?: Education[];
  resumeUrl?: string;
  portfolioUrl?: string;
  contactNumber?: string;
  location?: string;
  profileImage?: string;
}

type FormData = {
  name: string;
  bio: string;
  skills: string[];
  experience: number;
  education: string;
  resumeUrl: string;
  portfolioUrl: string;
  contactNumber: string;
  location: string;
  profileImage?: string;
};

const ProfileDashboard: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [activeSection, setActiveSection] = useState<"edit" | "view">("edit");
  const [formData, setFormData] = useState<FormData>({
    name: "",
    bio: "",
    skills: [],
    experience: 0,
    education: "",
    resumeUrl: "",
    portfolioUrl: "",
    contactNumber: "",
    location: "",
    profileImage: "",
  });
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [api, contextHolder] = notification.useNotification();

  // Predefined skills for dropdown
  const predefinedSkills = [
    "JavaScript",
    "TypeScript",
    "React",
    "Node.js",
    "Python",
    "Java",
    "C++",
    "SQL",
    "HTML",
    "CSS",
    "AWS",
    "Docker",
    "Git",
    "GraphQL",
    "MongoDB",
  ];

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      window.location.href = "/";
      return;
    }
    fetch("/api/profile", { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data: User) => {
        setUser(data);
        setFormData({
          name: data.name || "",
          bio: data.bio || "",
          skills: data.skills || [],
          experience: data.experience || 0,
          education:
            data.education
              ?.map(
                (e: Education) =>
                  `${e.degree} at ${e.institution} (${e.yearOfCompletion})`
              )
              .join("\n") || "",
          resumeUrl: data.resumeUrl || "",
          portfolioUrl: data.portfolioUrl || "",
          contactNumber: data.contactNumber || "",
          location: data.location || "",
          profileImage: data.profileImage || "",
        });
        setLoading(false);
      })
      .catch(() => {
        api.error({ message: "Error", description: "Could not load profile" });
        setLoading(false);
      });
  }, [api]);

  const handleUpdate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setUpdating(true);
    try {
      if (formData.contactNumber) {
        const phoneDigits = formData.contactNumber.replace(/\D/g, "");
        if (phoneDigits.length !== 10) {
          api.error({
            message: "Invalid Phone Number",
            description: "Phone number must be 10 digits",
            placement: "topRight",
          });
          setUpdating(false);
          return;
        }
      }
      // Parse education string back to array of objects
      let educationArr: Education[] = [];
      if (formData.education && typeof formData.education === "string") {
        educationArr = formData.education
          .split("\n")
          .map((edu: string) => {
            const match = edu.trim().match(/^(.*?) at (.*?) \((\d{4})\)$/);
            if (match) {
              return {
                degree: match[1].trim(),
                institution: match[2].trim(),
                yearOfCompletion: Number(match[3]),
              };
            }
            return null;
          })
          .filter((e): e is Education => Boolean(e));
      }

      const body = {
        ...formData,
        skills: Array.isArray(formData.skills)
          ? formData.skills.map((s: string) => s.trim()).filter(Boolean)
          : [],
        education: educationArr,
      };
      const token = localStorage.getItem("token");
      const res = await fetch("/api/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(body),
      });
      if (res.ok) {
        const updated: User = await res.json();
        setUser(updated);
        api.success({ message: "Profile Updated", placement: "topRight" });
      } else {
        api.error({ message: "Update Failed", placement: "topRight" });
      }
    } catch {
      api.error({ message: "Network Error", placement: "topRight" });
    } finally {
      setUpdating(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    api.success({ message: "Logged Out", placement: "topRight" });
    setTimeout(() => (window.location.href = "/"), 700);
  };

  if (loading)
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <Spin size="large" className="text-blue-600" />
      </div>
    );

  type Field = {
    label: string;
    key: keyof FormData;
    placeholder: string;
    textarea?: boolean;
    type?: string;
    select?: boolean;
  };

  const fields: Field[] = [
    { label: "Full Name", key: "name", placeholder: "Enter your name" },
    { label: "Bio", key: "bio", textarea: true, placeholder: "Tell us about yourself" },
    { label: "Skills", key: "skills", select: true, placeholder: "Select or type skills" },
    { label: "Experience (years)", key: "experience", type: "number", placeholder: "e.g., 5" },
    {
      label: "Education",
      key: "education",
      textarea: true,
      placeholder: `Example:
BS Computer Science at MIT (2020)
MS Software Engineering at Stanford (2022)`
    },
    { label: "Resume URL", key: "resumeUrl", placeholder: "e.g., https://your-resume.com" },
    { label: "Portfolio URL", key: "portfolioUrl", placeholder: "e.g., https://your-portfolio.com" },
    { label: "Contact Number", key: "contactNumber", placeholder: "e.g., +1 123-456-7890" },
    { label: "Location", key: "location", placeholder: "e.g., New York, NY" },
  ];

  return (
    <>
      {contextHolder}
      <div className="flex h-screen bg-gray-100 font-sans text-gray-900">
        {/* Sidebar */}
        <motion.aside
          initial={{ x: -300 }}
          animate={{ x: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="w-72 bg-white shadow-lg flex flex-col"
        >
          <div className="p-6 flex items-center gap-4 border-b border-gray-200">
            <Image src="/logo.png" alt="Logo" width={200} height={64} className="rounded-full" />
          </div>
          <nav className="!flex !flex-col flex-1 gap-2 mt-4 space-y-3">
            <Button
              type={activeSection === "edit" ? "primary" : "default"}
              icon={<EditOutlined />}
              block
              size="large"
              className="!flex !items-center !justify-start rounded-lg shadow-sm hover:shadow-md transition-all duration-200"
              onClick={() => setActiveSection("edit")}
            >
              Edit Profile
            </Button>
            <Button
              type={activeSection === "view" ? "primary" : "default"}
              icon={<UserOutlined />}
              block
              size="large"
              className="!flex !items-center !justify-start rounded-lg shadow-sm hover:shadow-md transition-all duration-200"
              onClick={() => setActiveSection("view")}
            >
              View Profile
            </Button>
          </nav>
          <div className="p-4 border-t border-gray-200">
            <Button
              onClick={handleLogout}
              icon={<LogoutOutlined />}
              type="primary"
              danger
              block
            >
              Logout
            </Button>
          </div>
        </motion.aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-8">
          <AnimatePresence mode="wait">
            {activeSection === "edit" && (
              <motion.div
                key="edit"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="max-w-2xl mx-auto bg-white rounded-xl shadow-sm p-8"
              >
                <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                  <EditOutlined className="text-blue-500" /> Edit Profile
                </h2>
                <form onSubmit={handleUpdate} className="space-y-6">
                  {fields.map(({ label, key, textarea, type, select, placeholder }) => (
                    <div key={key}>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {label}
                      </label>
                      {select ? (
                        <Select
                          mode="tags"
                          value={formData[key]}
                          onChange={(value) =>
                            setFormData({ ...formData, [key]: value })
                          }
                          placeholder={placeholder}
                          options={predefinedSkills.map((skill) => ({
                            label: skill,
                            value: skill,
                          }))}
                          className="w-full"
                          dropdownStyle={{ zIndex: 1000 }}
                        />
                      ) : textarea ? (
                        <Input.TextArea
                          rows={4}
                          value={formData[key]}
                          onChange={(e) =>
                            setFormData({ ...formData, [key]: e.target.value })
                          }
                          placeholder={placeholder}
                          className="w-full rounded-lg border-gray-300 focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50 transition-all"
                        />
                      ) : (
                        <Input
                          type={type || "text"}
                          value={formData[key]}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              [key]:
                                type === "number"
                                  ? Number(e.target.value)
                                  : e.target.value,
                            })
                          }
                          placeholder={placeholder}
                          className="w-full rounded-lg border-gray-300 focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50 transition-all"
                        />
                      )}
                    </div>
                  ))}
                  <Button
                    htmlType="submit"
                    loading={updating}
                    type="primary"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg py-2 text-base font-medium transition-colors"
                  >
                    Save Changes
                  </Button>
                </form>
              </motion.div>
            )}

            {activeSection === "view" && (
              <motion.div
                key="view"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="max-w-2xl mx-auto bg-white rounded-xl shadow-sm p-8"
              >
                <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                  <UserOutlined className="text-blue-500" /> Profile Information
                </h2>
                <div className="space-y-5 text-gray-700">
                  <p><strong className="font-medium">Email:</strong> {user?.email}</p>
                  <p><strong className="font-medium">Name:</strong> {user?.name || "—"}</p>
                  <p><strong className="font-medium">Bio:</strong> {user?.bio || "—"}</p>
                  <p><strong className="font-medium">Skills:</strong> {user?.skills?.join(", ") || "—"}</p>
                  <p><strong className="font-medium">Experience:</strong> {user?.experience || 0} years</p>
                  <p>
                    <strong className="font-medium">Education:</strong>{" "}
                    {user?.education
                      ?.map(
                        (e) =>
                          `${e.degree} at ${e.institution} (${e.yearOfCompletion})`
                      )
                      .join("; ") || "—"}
                  </p>
                  <p>
                    <strong className="font-medium">Resume:</strong>{" "}
                    {user?.resumeUrl ? (
                      <a href={user.resumeUrl} className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">
                        View Resume
                      </a>
                    ) : (
                      "—"
                    )}
                  </p>
                  <p>
                    <strong className="font-medium">Portfolio:</strong>{" "}
                    {user?.portfolioUrl ? (
                      <a href={user.portfolioUrl} className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">
                        View Portfolio
                      </a>
                    ) : (
                      "—"
                    )}
                  </p>
                  <p><strong className="font-medium">Contact:</strong> {user?.contactNumber || "—"}</p>
                  <p><strong className="font-medium">Location:</strong> {user?.location || "—"}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </>
  );
};

export default ProfileDashboard;