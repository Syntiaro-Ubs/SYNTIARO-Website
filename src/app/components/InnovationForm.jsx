import { ChevronDown, Lightbulb, Upload } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";

const countryCodes = [
  { code: "+91", country: "India", flag: "🇮🇳" },
  { code: "+1", country: "USA", flag: "🇺🇸" },
  { code: "+44", country: "UK", flag: "🇬🇧" },
  { code: "+61", country: "Australia", flag: "🇦🇺" },
  { code: "+81", country: "Japan", flag: "🇯🇵" },
  { code: "+86", country: "China", flag: "🇨🇳" },
  { code: "+49", country: "Germany", flag: "🇩🇪" },
  { code: "+33", country: "France", flag: "🇫🇷" },
  { code: "+971", country: "UAE", flag: "🇦🇪" },
  { code: "+65", country: "Singapore", flag: "🇸🇬" },
];

export function InnovationForm() {
  const [fileName, setFileName] = useState("");
  const [marksheet10th, setMarksheet10th] = useState("");
  const [marksheet12th, setMarksheet12th] = useState("");
  const [marksheetGrad, setMarksheetGrad] = useState("");
  const [marksheetPostGrad, setMarksheetPostGrad] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [selectedFlag, setSelectedFlag] = useState("🇮🇳");

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('application/pdf') && !file.type.startsWith('image/')) {
        toast.error("Please upload a PDF or image file");
        e.target.value = "";
        setFileName("");
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        toast.error("File size must be less than 5MB");
        e.target.value = "";
        setFileName("");
        return;
      }
      setFileName(file.name);
    }
  };

  const handleMarksheetChange = (e, setter) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('application/pdf') && !file.type.startsWith('image/')) {
        toast.error("Please upload a PDF or image file");
        e.target.value = "";
        setter("");
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        toast.error("File size must be less than 5MB");
        e.target.value = "";
        setter("");
        return;
      }
      setter(file.name);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    // Validate required fields
    const requiredFields = ["firstName", "lastName", "email", "mobile", "ideaTitle", "description", "marksheet10th", "marksheet12th", "marksheetGrad", "marksheetPostGrad"];
    for (const field of requiredFields) {
      if (!formData.get(field)) {
        toast.error("Please fill in all required fields");
        return;
      }
    }

    toast.success("Your innovation has been submitted successfully! Our team will review it within 7 business days.");
    e.currentTarget.reset();
    setFileName("");
    setMarksheet10th("");
    setMarksheet12th("");
    setMarksheetGrad("");
    setMarksheetPostGrad("");
  };

  return (
    <section id="innovation-form" className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h3 className="text-3xl md:text-4xl font-light text-gray-900 dark:text-white mb-4 font-['Poppins'] pb-3 border-b border-gray-300 dark:border-gray-700 inline-block">
            Ready to Share Your Innovation?
          </h3>
          <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed max-w-2xl mx-auto">
            Fill out the form below and our innovation team will review your submission
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Card className="shadow-[0_20px_80px_rgba(0,0,0,0.3)] dark:shadow-[0_20px_80px_rgba(6,182,212,0.2)] bg-white dark:bg-gray-900 transition-all duration-300 hover:shadow-[0_25px_100px_rgba(0,0,0,0.4)] dark:hover:shadow-[0_25px_100px_rgba(6,182,212,0.3)]">
            <CardHeader className="text-white transition-colors duration-300">
              <CardTitle className="flex items-center justify-center gap-2 font-medium text-gray-900 dark:text-white transition-colors duration-300">
                <Lightbulb className="w-6 h-6 text-teal-400 dark:text-teal-500" />
                Innovation Submission Form
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 md:p-8 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* First Name and Last Name */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName" className="text-blue-900 dark:text-gray-200 transition-colors duration-300">
                      First Name *
                    </Label>
                    <Input
                      id="firstName"
                      name="firstName"
                      placeholder="First name"
                      className="border-2 border-gray-300 dark:border-gray-600 focus:border-teal-500 dark:focus:border-teal-400 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="lastName" className="text-blue-900 dark:text-gray-200 transition-colors duration-300">
                      Last Name *
                    </Label>
                    <Input
                      id="lastName"
                      name="lastName"
                      placeholder="Last name"
                      className="border-2 border-gray-300 dark:border-gray-600 focus:border-teal-500 dark:focus:border-teal-400 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300"
                      required
                    />
                  </div>
                </div>

                {/* Email and Mobile */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-blue-900 dark:text-gray-200 transition-colors duration-300">
                      Email *
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="email@example.com"
                      className="border-2 border-gray-300 dark:border-gray-600 focus:border-teal-500 dark:focus:border-teal-400 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="mobile" className="text-blue-900 dark:text-gray-200 transition-colors duration-300">
                      Mobile Number *
                    </Label>
                    <div className="flex gap-2">
                      {/* Country Code Dropdown */}
                      <div className="relative">
                        <select
                          id="countryCode"
                          name="countryCode"
                          value={countryCode}
                          onChange={(e) => {
                            const selected = countryCodes.find(c => c.code === e.target.value);
                            setCountryCode(e.target.value);
                            setSelectedFlag(selected?.flag || "🇮🇳");
                          }}
                          className="border-2 border-gray-300 dark:border-gray-600 focus:border-teal-500 dark:focus:border-teal-400 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300 rounded-md px-3 py-2 pr-8 appearance-none cursor-pointer h-[42px] w-[95px]"
                        >
                          {countryCodes.map((country) => (
                            <option key={country.code} value={country.code}>
                              {country.flag} {country.code}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="w-4 h-4 text-gray-500 dark:text-gray-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                      
                      {/* Phone Number Input */}
                      <Input
                        id="mobile"
                        name="mobile"
                        type="tel"
                        placeholder="00000 00000"
                        maxLength={10}
                        pattern="[0-9]{10}"
                        onInput={(e) => {
                          const target = e.target;
                          target.value = target.value.replace(/[^0-9]/g, '');
                        }}
                        className="border-2 border-gray-300 dark:border-gray-600 focus:border-teal-500 dark:focus:border-teal-400 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300 flex-1 h-[42px]"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Education Details - All in one horizontal line */}
                <div className="space-y-2">
                  <Label className="text-blue-900 dark:text-gray-200 transition-colors duration-300">
                    Education Details (PDF only) *
                  </Label>
                  <div className="flex gap-2 flex-wrap">
                    {/* 10th Marksheet */}
                    <div className="space-y-1 flex-shrink-0">
                      <Label htmlFor="marksheet10th" className="text-xs text-blue-900 dark:text-gray-300 block text-center">
                        10th *
                      </Label>
                      <div className="relative">
                        <Input
                          id="marksheet10th"
                          name="marksheet10th"
                          type="file"
                          accept=".pdf"
                          onChange={(e) => handleMarksheetChange(e, setMarksheet10th)}
                          className="hidden"
                          required
                        />
                        <label
                          htmlFor="marksheet10th"
                          className="flex items-center justify-center gap-1 border-2 border-dashed border-gray-400 dark:border-gray-600 rounded-lg px-2 py-1.5 cursor-pointer hover:border-teal-500 dark:hover:border-teal-400 hover:bg-white dark:hover:bg-gray-900 transition-all duration-300 bg-white dark:bg-gray-900 text-xs w-20"
                        >
                          <Upload className="w-3 h-3 text-gray-500 dark:text-gray-400" />
                          <span className="text-gray-600 dark:text-gray-400">
                            {marksheet10th ? "✓" : "PDF"}
                          </span>
                        </label>
                      </div>
                    </div>

                    {/* 12th Marksheet */}
                    <div className="space-y-1 flex-shrink-0">
                      <Label htmlFor="marksheet12th" className="text-xs text-blue-900 dark:text-gray-300 block text-center">
                        12th *
                      </Label>
                      <div className="relative">
                        <Input
                          id="marksheet12th"
                          name="marksheet12th"
                          type="file"
                          accept=".pdf"
                          onChange={(e) => handleMarksheetChange(e, setMarksheet12th)}
                          className="hidden"
                          required
                        />
                        <label
                          htmlFor="marksheet12th"
                          className="flex items-center justify-center gap-1 border-2 border-dashed border-gray-400 dark:border-gray-600 rounded-lg px-2 py-1.5 cursor-pointer hover:border-teal-500 dark:hover:border-teal-400 hover:bg-white dark:hover:bg-gray-900 transition-all duration-300 bg-white dark:bg-gray-900 text-xs w-20"
                        >
                          <Upload className="w-3 h-3 text-gray-500 dark:text-gray-400" />
                          <span className="text-gray-600 dark:text-gray-400">
                            {marksheet12th ? "✓" : "PDF"}
                          </span>
                        </label>
                      </div>
                    </div>

                    {/* Graduate Marksheet */}
                    <div className="space-y-1 flex-shrink-0">
                      <Label htmlFor="marksheetGrad" className="text-xs text-blue-900 dark:text-gray-300 block text-center">
                        Graduate *
                      </Label>
                      <div className="relative">
                        <Input
                          id="marksheetGrad"
                          name="marksheetGrad"
                          type="file"
                          accept=".pdf"
                          onChange={(e) => handleMarksheetChange(e, setMarksheetGrad)}
                          className="hidden"
                          required
                        />
                        <label
                          htmlFor="marksheetGrad"
                          className="flex items-center justify-center gap-1 border-2 border-dashed border-gray-400 dark:border-gray-600 rounded-lg px-2 py-1.5 cursor-pointer hover:border-teal-500 dark:hover:border-teal-400 hover:bg-white dark:hover:bg-gray-900 transition-all duration-300 bg-white dark:bg-gray-900 text-xs w-24"
                        >
                          <Upload className="w-3 h-3 text-gray-500 dark:text-gray-400" />
                          <span className="text-gray-600 dark:text-gray-400">
                            {marksheetGrad ? "✓" : "PDF"}
                          </span>
                        </label>
                      </div>
                    </div>

                    {/* Post Graduate Marksheet */}
                    <div className="space-y-1 flex-shrink-0">
                      <Label htmlFor="marksheetPostGrad" className="text-xs text-blue-900 dark:text-gray-300 block text-center">
                        Post Grad *
                      </Label>
                      <div className="relative">
                        <Input
                          id="marksheetPostGrad"
                          name="marksheetPostGrad"
                          type="file"
                          accept=".pdf"
                          onChange={(e) => handleMarksheetChange(e, setMarksheetPostGrad)}
                          className="hidden"
                          required
                        />
                        <label
                          htmlFor="marksheetPostGrad"
                          className="flex items-center justify-center gap-1 border-2 border-dashed border-gray-400 dark:border-gray-600 rounded-lg px-2 py-1.5 cursor-pointer hover:border-teal-500 dark:hover:border-teal-400 hover:bg-white dark:hover:bg-gray-900 transition-all duration-300 bg-white dark:bg-gray-900 text-xs w-24"
                        >
                          <Upload className="w-3 h-3 text-gray-500 dark:text-gray-400" />
                          <span className="text-gray-600 dark:text-gray-400">
                            {marksheetPostGrad ? "✓" : "PDF"}
                          </span>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Idea Title and PDF Document Upload - Side by side */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="ideaTitle" className="text-blue-900 dark:text-gray-200 transition-colors duration-300">
                      Idea Title *
                    </Label>
                    <Input
                      id="ideaTitle"
                      name="ideaTitle"
                      placeholder="Innovation title"
                      className="border-2 border-gray-300 dark:border-gray-600 focus:border-teal-500 dark:focus:border-teal-400 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="document" className="text-blue-900 dark:text-gray-200 transition-colors duration-300">
                      Upload PDF Document
                    </Label>
                    <div className="relative">
                      <Input
                        id="document"
                        name="document"
                        type="file"
                        accept=".pdf"
                        onChange={handleFileChange}
                        className="hidden"
                      />
                      <label
                        htmlFor="document"
                        className="flex items-center justify-center gap-2 border-2 border-dashed border-gray-400 dark:border-gray-600 rounded-lg px-3 py-2 cursor-pointer hover:border-teal-500 dark:hover:border-teal-400 hover:bg-white dark:hover:bg-gray-900 transition-all duration-300 bg-white dark:bg-gray-900"
                      >
                        <Upload className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                        <span className="text-sm text-gray-600 dark:text-gray-400 transition-colors duration-300 truncate">
                          {fileName || "Upload PDF"}
                        </span>
                      </label>
                    </div>
                  </div>
                </div>

                {/* Description - Limited to 3 lines with scroll */}
                <div className="space-y-2">
                  <Label htmlFor="description" className="text-blue-900 dark:text-gray-200 transition-colors duration-300">
                    Description *
                  </Label>
                  <Textarea
                    id="description"
                    name="description"
                    rows={3}
                    placeholder="Describe your innovation in detail. What problem does it solve? What makes it unique?"
                    className="resize-y overflow-y-auto border-2 border-gray-300 dark:border-gray-600 focus:border-teal-500 dark:focus:border-teal-400 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300 relative max-w-md"
                    style={{
                      backgroundImage: `
                        linear-gradient(45deg, transparent 0%, transparent calc(100% - 3px), rgb(20, 184, 166) calc(100% - 3px), rgb(20, 184, 166) 100%),
                        linear-gradient(45deg, transparent 0%, transparent calc(100% - 2px), rgb(20, 184, 166) calc(100% - 2px), rgb(20, 184, 166) 100%),
                        linear-gradient(135deg, rgb(20, 184, 166) 0%, rgb(20, 184, 166) 3px, transparent 3px, transparent 100%),
                        linear-gradient(135deg, rgb(20, 184, 166) 0%, rgb(20, 184, 166) 2px, transparent 2px, transparent 100%)
                      `,
                      backgroundSize: '20px 20px, 16px 16px, 20px 20px, 16px 16px',
                      backgroundPosition: 'bottom 2px right 2px, bottom 5px right 5px, top 2px left 2px, top 5px left 5px',
                      backgroundRepeat: 'no-repeat'
                    }}
                    required
                  />
                </div>

                {/* Submit Button - Professional and smaller */}
                <div className="flex justify-center">
                  <Button
                    type="submit"
                    className="bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 dark:from-teal-600 dark:to-cyan-600 dark:hover:from-teal-700 dark:hover:to-cyan-700 text-white px-8 py-2.5 border-0 shadow-lg transition-colors duration-300"
                  >
                    Submit Innovation
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-8"
        >
          <p className="text-xl text-gray-700 dark:text-gray-300 transition-colors duration-300">
            With{" "}
            <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-teal-400 dark:to-cyan-400 transition-colors duration-300">
              SYNTIARO
            </span>
            , Innovate Beyond Limits
          </p>
        </motion.div>
      </div>
    </section>
  );
}
