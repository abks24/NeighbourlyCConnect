import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { IoEyeOffOutline } from "react-icons/io5";
import { MdOutlineRemoveRedEye } from "react-icons/md";
import toast from "react-hot-toast";
import { imageUpload } from "../../api/utils";
import useAuth from "../../hooks/useAuth";
import { CgSpinnerTwoAlt } from "react-icons/cg";
import { useWorkers } from '../../contexts/WorkersContext';

const Register = () => {
  const [showPass, setShowPass] = useState(false);
  const [role, setRole] = useState("");
  const [workerType, setWorkerType] = useState("");
  const [localLoading, setLocalLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const {
    createUser,
    updateUserProfile,
    signInWithGoogleAndSave,
    loading,
  } = useAuth();

  const { addWorker } = useWorkers();

  // Test backend connection on component mount
  useEffect(() => {
    const testBackendConnection = async () => {
      const apiUrl = import.meta.env.VITE_API_URL;
      console.log('API URL:', apiUrl);
      
      if (apiUrl && apiUrl !== 'undefined') {
        try {
          const response = await fetch(apiUrl);
          console.log('Backend connection test:', response.status, response.statusText);
        } catch (error) {
          console.error('Backend connection failed:', error.message);
        }
      } else {
        console.warn('API URL not configured');
      }
    };

    testBackendConnection();
  }, []);

  // React hook form
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch
  } = useForm();

  const watchRole = watch("role");

  const onSubmit = async (data) => {
    const { email, name, password, phone } = data;
    const image = data.image[0];

    try {
      setLocalLoading(true);

      // Upload img & get the live url
      const image_url = await imageUpload(image);

      // User registration with Firebase
      await createUser(email, password);

      // Save username and photo in Firebase
      await updateUserProfile(name, image_url);

      // Prepare user data for database
      const userData = {
        name,
        photo: image_url,
        email,
        phone: phone || 'Not provided',
        role,
        workerType: role === "worker" ? workerType : "",
        status: "Available",
      };
      
      console.log('Saving user data:', userData);
      
      // Add to local context for immediate display (only if worker)
      if (role === "worker") {
        addWorker(userData);
        toast.success("✅ Worker registration successful! Your profile is now visible in Services.");
      } else {
        toast.success("Registration successful!");
      }
      
      // Try to save to backend if available
      const apiUrl = import.meta.env.VITE_API_URL;
      if (apiUrl && apiUrl !== 'undefined') {
        try {
          const response = await fetch(`${apiUrl}/user`, {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(userData),
          });

          if (!response.ok) {
            console.warn('User data save failed, but Firebase registration succeeded');
          } else {
            console.log('User data saved successfully to backend');
          }
        } catch (dbError) {
          console.warn('Database save error, but registration succeeded:', dbError);
        }
      }

      navigate("/");
    } catch (err) {
      console.error('Registration error:', err);
      toast.error(err.message);
    } finally {
      setLocalLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      setLocalLoading(true);
      await signInWithGoogleAndSave();
      
      toast.success("Sign In Successful!");
      
      // Use a small delay to ensure smooth navigation
      setTimeout(() => {
        navigate(from, { replace: true });
      }, 1000);
      
    } catch (err) {
      console.log('Google sign-in error:', err);
      
      // Check if it's a fetch error vs auth error
      if (err.message && err.message.includes('Failed to fetch')) {
        // This is just a database save error, auth was successful
        toast.success("Sign In Successful! (Some data may not be saved)");
        setTimeout(() => {
          navigate(from, { replace: true });
        }, 1000);
      } 
      else if (err.code === 'auth/popup-blocked') {
        toast.error('Popup was blocked. Please allow popups or try email sign-in.');
      } else if (err.code === 'auth/popup-closed-by-user') {
        toast.error('Sign-in was cancelled.');
      } else {
        toast.error(err.message || 'Sign-in failed. Please try again.');
      }
    } finally {
      setLocalLoading(false);
    }
  };

  return (
    <div>
      <div className="py-16 min-h-screen">
        <div className="flex bg-white rounded-lg shadow-lg overflow-hidden mx-auto max-w-sm lg:max-w-4xl">
          <div
            className="hidden lg:block lg:w-1/2 bg-cover"
            style={{
              backgroundImage: 'url("https://i.ibb.co.com/WnzxYz6/max-larochelle-Qz-P1-Gc-DOSC8-unsplash.jpg")',
            }}
          ></div>
          <div className="w-full p-8 lg:w-1/2">
            <div className="flex justify-center items-center mb-4">
              <img src="./logo.png" alt="Neighbourly Logo" className="w-16 h-16" />
            </div>
            <p className="text-xl text-gray-600 text-center">
              Welcome to Neighbourly!
            </p>

            {/* Google Authentication */}
            <button
              onClick={handleGoogleSignIn}
              disabled={localLoading}
              className="flex items-center justify-center mt-4 text-white rounded-lg shadow-md hover:bg-gray-100 w-full cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <div className="px-4 py-3">
                <svg className="h-6 w-6" viewBox="0 0 40 40">
                  <path
                    d="M36.3425 16.7358H35V16.6667H20V23.3333H29.4192C28.045 27.2142 24.3525 30 20 30C14.4775 30 10 25.5225 10 20C10 14.4775 14.4775 9.99999 20 9.99999C22.5492 9.99999 24.8683 10.9617 26.6342 12.5325L31.3483 7.81833C28.3717 5.04416 24.39 3.33333 20 3.33333C10.7958 3.33333 3.33335 10.7958 3.33335 20C3.33335 29.2042 10.7958 36.6667 20 36.6667C29.2042 36.6667 36.6667 29.2042 36.6667 20C36.6667 18.8825 36.5517 17.7917 36.3425 16.7358Z"
                    fill="#FFC107"
                  />
                  <path
                    d="M5.25497 12.2425L10.7308 16.2583C12.2125 12.59 15.8008 9.99999 20 9.99999C22.5491 9.99999 24.8683 10.9617 26.6341 12.5325L31.3483 7.81833C28.3716 5.04416 24.39 3.33333 20 3.33333C13.5983 3.33333 8.04663 6.94749 5.25497 12.2425Z"
                    fill="#FF3D00"
                  />
                  <path
                    d="M20 36.6667C24.305 36.6667 28.2167 35.0192 31.1742 32.34L26.0159 27.975C24.3425 29.2425 22.2625 30 20 30C15.665 30 11.9842 27.2359 10.5975 23.3784L5.16254 27.5659C7.92087 32.9634 13.5225 36.6667 20 36.6667Z"
                    fill="#4CAF50"
                  />
                  <path
                    d="M36.3425 16.7358H35V16.6667H20V23.3333H29.4192C28.7592 25.1975 27.56 26.805 26.0133 27.9758C26.0142 27.975 26.015 27.975 26.0158 27.9742L31.1742 32.3392C30.8092 32.6708 36.6667 28.3333 36.6667 20C36.6667 18.8825 36.5517 17.7917 36.3425 16.7358Z"
                    fill="#1976D2"
                  />
                </svg>
              </div>
              <h1 className="px-4 py-3 w-5/6 text-center text-gray-600 font-bold cursor-pointer">
                {localLoading ? "Signing in..." : "Sign in with Google"}
              </h1>
            </button>
            <div className="mt-4 flex items-center justify-between">
              <span className="border-b w-1/5 lg:w-1/4" />
              <span className="text-xs text-center text-gray-500 uppercase">
                or register with email
              </span>
              <span className="border-b w-1/5 lg:w-1/4" />
            </div>

            <form onSubmit={handleSubmit(onSubmit)}>
              {/* Name */}
              <div className="mt-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">
                  Full Name
                </label>
                <input
                  className="bg-gray-200 text-gray-700 focus:outline-none focus:shadow-outline border border-gray-300 rounded py-2 px-4 block w-full appearance-none"
                  type="text"
                  placeholder="Enter your full name"
                  {...register("name", { required: true })}
                />
                {errors.name && (
                  <span className="text-red-500 font-semibold text-md mt-1">
                    *Name is required
                  </span>
                )}
              </div>

              {/* Email */}
              <div className="mt-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">
                  Email Address
                </label>
                <input
                  className="bg-gray-200 text-gray-700 focus:outline-none focus:shadow-outline border border-gray-300 rounded py-2 px-4 block w-full appearance-none"
                  type="email"
                  placeholder="Enter your email"
                  {...register("email", { required: true })}
                />
                {errors.email && (
                  <span className="text-red-500 font-semibold text-md mt-1">
                    *Email is required
                  </span>
                )}
              </div>

              {/* Phone Number (Required for workers) */}
              <div className="mt-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">
                  Phone Number {role === "worker" && "*"}
                </label>
                <input
                  className="bg-gray-200 text-gray-700 focus:outline-none focus:shadow-outline border border-gray-300 rounded py-2 px-4 block w-full appearance-none"
                  type="tel"
                  placeholder="+1 234-567-8900"
                  {...register("phone", { 
                    required: role === "worker",
                    pattern: {
                      value: /^[+]?[0-9\s\-\(\)]{10,20}$/,
                      message: "Please enter a valid phone number"
                    }
                  })}
                />
                {errors.phone && role === "worker" && (
                  <span className="text-red-500 font-semibold text-md mt-1">
                    *{errors.phone.message || "Phone number is required for workers"}
                  </span>
                )}
              </div>

              {/* Password */}
              <div className="mt-4">
                <div className="flex justify-between items-center">
                  <label className="block text-gray-700 text-sm font-bold mb-2">
                    Password
                  </label>
                </div>

                <div className="relative">
                  <input
                    className="bg-gray-200 text-gray-700 focus:outline-none focus:shadow-outline border border-gray-300 rounded py-2 px-4 block w-full appearance-none"
                    type={showPass ? "text" : "password"}
                    placeholder="Create a strong password"
                    {...register("password", {
                      required: true,
                      minLength: 6,
                      maxLength: 20,
                      pattern: /(?=.*[A-Z])(?=.*[!@#$&*])(?=.*[0-9])(?=.*[a-z])/,
                    })}
                  />
                  {/* Eye Icon */}
                  <span
                    className="absolute inset-y-0 right-3 flex items-center cursor-pointer text-xl text-gray-600"
                    onClick={() => setShowPass(!showPass)}
                  >
                    {showPass ? (
                      <IoEyeOffOutline />
                    ) : (
                      <MdOutlineRemoveRedEye />
                    )}
                  </span>
                </div>
                {errors.password?.type === "required" && (
                  <span className="text-red-500 font-semibold text-md mt-2">
                    Password is required
                  </span>
                )}
                {errors.password?.type === "minLength" && (
                  <span className="text-red-500 font-semibold text-md mt-2">
                    Password must be at least 6 characters
                  </span>
                )}
                {errors.password?.type === "maxLength" && (
                  <span className="text-red-500 font-semibold text-md mt-2">
                    Password must be less than 20 characters
                  </span>
                )}
                {errors.password?.type === "pattern" && (
                  <span className="text-red-500 font-semibold text-md mt-2">
                    Password must include uppercase, lowercase, number, and special character
                  </span>
                )}
              </div>

              {/* Role Selection */}
              <div className="mt-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">
                  Select Role *
                </label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  required
                  className="bg-gray-200 text-gray-700 focus:outline-none focus:shadow-outline border border-gray-300 rounded py-2 px-4 block w-full appearance-none"
                >
                  <option value="">Choose your role</option>
                  <option value="resident">Resident (Looking for services)</option>
                  <option value="worker">Worker (Providing services)</option>
                </select>
              </div>

              {/* Worker type dropdown, shown only if role is worker */}
              {role === "worker" && (
                <div className="mt-4">
                  <label className="block text-gray-700 text-sm font-bold mb-2">
                    Select Your Service Type *
                  </label>
                  <select
                    value={workerType}
                    onChange={(e) => setWorkerType(e.target.value)}
                    required
                    className="bg-gray-200 text-gray-700 focus:outline-none focus:shadow-outline border border-gray-300 rounded py-2 px-4 block w-full appearance-none"
                  >
                    <option value="">Choose your service category</option>
                    <option value="plumber">Plumber</option>
                    <option value="electrician">Electrician</option>
                    <option value="cleaner">Cleaner</option>
                    <option value="gardener">Gardener</option>
                    <option value="carpenter">Carpenter</option>
                  </select>
                  {!workerType && (
                    <span className="text-red-500 font-semibold text-md mt-1">
                      *Please select your service type
                    </span>
                  )}
                </div>
              )}

              {/* Image upload */}
              <div className="mt-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">
                  Profile Photo *
                </label>
                <div className="flex items-center justify-center w-full">
                  <label className="flex flex-col items-center justify-center w-full h-40 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-200 hover:bg-gray-300">
                    <div className="flex flex-col items-center justify-center pt-2 pb-0">
                      <svg
                        className="w-8 h-8 mb-4 text-gray-500"
                        aria-hidden="true"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 20 16"
                      >
                        <path
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"
                        />
                      </svg>
                      <p className="mb-2 text-sm text-gray-500">
                        <span className="font-semibold">Click to upload</span>{" "}
                        or drag and drop
                      </p>
                      <p className="text-xs text-gray-500">
                        SVG, PNG, JPG or GIF (MAX. 800x400px)
                      </p>
                    </div>
                    <input
                      type="file"
                      className="file-input file-input-bordered file-input-xs w-full max-w-xs my-2"
                      accept="image/*"
                      {...register("image", { required: true })}
                    />
                  </label>
                </div>
                {errors.image && (
                  <span className="text-red-500 font-semibold text-md mt-1">
                    *Profile photo is required
                  </span>
                )}
              </div>

              {/* Submit button */}
              <div className="mt-8">
                <button
                  disabled={localLoading}
                  type="submit"
                  className="bg-gradient-to-r from-sky-900 to-zinc-900 hover:bg-gradient-to-r hover:from-zinc-700 hover:to-zinc-900 text-white font-bold py-3 px-4 w-full rounded hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
                >
                  {localLoading ? (
                    <CgSpinnerTwoAlt className="animate-spin m-auto text-xl" />
                  ) : (
                    role === "worker" ? "Register as Worker" : "Create Account"
                  )}
                </button>
              </div>
            </form>

            {/* Login link */}
            <div className="mt-4 flex items-center justify-between">
              <span className="border-b w-1/5 md:w-1/4" />
              <Link to="/login" className="text-xs text-gray-500 uppercase hover:text-blue-600">
                Already have an account? Sign in
              </Link>
              <span className="border-b w-1/5 md:w-1/4" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;