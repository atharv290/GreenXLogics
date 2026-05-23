import { useState } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { Truck, Network, Leaf, ArrowRight } from 'lucide-react';

export default function SignupPage() {
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'shipper' | 'transporter'>('shipper');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          password,
          role,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error|| 'Registration failed');
      }

      // Redirect to login after successful signup
      navigate('/');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Signup failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-[#1E3A8A] via-[#1E3A8A] to-[#16A34A] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(22,163,74,0.2),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_70%,rgba(30,58,138,0.3),transparent_50%)]" />

        <div className="relative z-10 flex flex-col items-center justify-center w-full px-12 text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20">
              <Leaf className="w-12 h-12 text-[#16A34A]" />
            </div>
            <h1 className="text-5xl font-bold text-white">GreenLogix</h1>
          </div>

          <p className="text-xl text-white/90 max-w-md">
            Join the AI-powered logistics revolution.
            Reduce costs. Reduce emissions.
          </p>

          <div className="mt-12 flex items-center gap-8 text-white/80">
            <div className="text-center">
              <div className="text-3xl font-bold text-[#16A34A]">45%</div>
              <div className="text-sm">Cost Reduction</div>
            </div>
            <div className="w-px h-12 bg-white/30" />
            <div className="text-center">
              <div className="text-3xl font-bold text-[#16A34A]">60%</div>
              <div className="text-sm">CO₂ Savings</div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Signup Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-gray-50">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Create Account
            </h2>
            <p className="text-gray-600 mb-8">
              Start optimizing your logistics today
            </p>

            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 rounded-lg text-sm">
                {error}
              </div>
            )}

            {/* Role Selector */}
            <div className="flex gap-3 mb-6">
              <button
                type="button"
                onClick={() => setRole('shipper')}
                className={`flex-1 py-3 rounded-lg font-medium ${
                  role === 'shipper'
                    ? 'bg-[#16A34A] text-white'
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                Shipper
              </button>
              <button
                type="button"
                onClick={() => setRole('transporter')}
                className={`flex-1 py-3 rounded-lg font-medium ${
                  role === 'transporter'
                    ? 'bg-[#1E3A8A] text-white'
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                Transporter
              </button>
            </div>

            <form onSubmit={handleSignup} className="space-y-5">
              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#16A34A] outline-none"
              />

              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#16A34A] outline-none"
              />

              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#16A34A] outline-none"
              />

              <button
                type="submit"
                disabled={isLoading}
                className={`w-full py-3 rounded-lg text-white font-medium flex items-center justify-center gap-2 ${
                  role === 'shipper'
                    ? 'bg-[#16A34A]'
                    : 'bg-[#1E3A8A]'
                }`}
              >
                {isLoading ? 'Creating Account...' : 'Sign Up'}
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>

            <div className="mt-6 text-center text-sm text-gray-600">
              Already have an account?{' '}
              <span
                onClick={() => navigate('/')}
                className="text-[#16A34A] font-medium cursor-pointer"
              >
                Sign In
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
