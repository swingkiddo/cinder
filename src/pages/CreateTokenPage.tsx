import React, { useState } from 'react';

const CreateTokenPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    symbol: '',
    description: '',
    category: 'meme',
    initialSupply: '',
    image: null as File | null
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setFormData(prev => ({
      ...prev,
      image: file
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Симуляция создания токена
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    alert('🔥 Token launched successfully!');
    setIsSubmitting(false);
    
    // Сброс формы
    setFormData({
      name: '',
      symbol: '',
      description: '',
      category: 'meme', 
      initialSupply: '',
      image: null
    });
  };

  return (
    <div className="min-h-screen pt-8 pb-16">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            🔥 Launch New Token
          </h1>
          <p className="text-white/70 text-lg">
            Create your burn token in minutes
          </p>
        </div>

        {/* Form */}
        <div className="bg-primary-dark/40 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Token Image */}
            <div>
              <label className="block text-white font-medium mb-3">
                Token Image
              </label>
              <div className="flex items-center space-x-4">
                <div className="w-20 h-20 bg-white/10 border-2 border-dashed border-white/30 rounded-xl flex items-center justify-center">
                  {formData.image ? (
                    <img 
                      src={URL.createObjectURL(formData.image)} 
                      alt="Preview" 
                      className="w-16 h-16 rounded-lg object-cover"
                    />
                  ) : (
                    <svg className="w-8 h-8 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                    </svg>
                  )}
                </div>
                <label className="cursor-pointer bg-white/10 text-white px-4 py-2 rounded-lg border border-white/20 hover:bg-white/20 transition-colors">
                  Choose File
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
              </div>
              <p className="text-white/50 text-sm mt-2">PNG, JPG or GIF (max 5MB)</p>
            </div>

            {/* Token Name */}
            <div>
              <label htmlFor="name" className="block text-white font-medium mb-3">
                Token Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Enter token name..."
                required
                className="w-full px-4 py-3 bg-white/10 text-white placeholder-white/50 border border-white/20 rounded-xl focus:border-primary-yellow focus:outline-none transition-colors"
              />
            </div>

            {/* Token Symbol */}
            <div>
              <label htmlFor="symbol" className="block text-white font-medium mb-3">
                Token Symbol
              </label>
              <input
                type="text"
                id="symbol"
                name="symbol"
                value={formData.symbol}
                onChange={handleInputChange}
                placeholder="SYMBOL"
                required
                className="w-full px-4 py-3 bg-white/10 text-white placeholder-white/50 border border-white/20 rounded-xl focus:border-primary-yellow focus:outline-none transition-colors uppercase"
                maxLength={8}
              />
            </div>

            {/* Category */}
            <div>
              <label htmlFor="category" className="block text-white font-medium mb-3">
                Token Category
              </label>
              <div className="flex flex-wrap gap-3">
                {['meme', 'project'].map((cat) => (
                  <label key={cat} className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="category"
                      value={cat}
                      checked={formData.category === cat}
                      onChange={handleInputChange}
                      className="sr-only"
                    />
                    <div className={`px-6 py-2 rounded-xl font-medium transition-all ${
                      formData.category === cat
                        ? 'bg-primary-yellow text-primary-dark'
                        : 'bg-white/10 text-white border border-white/20 hover:border-white/40'
                    }`}>
                      {cat === 'meme' ? 'Meme' : 'Project'}
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Description */}
            <div>
              <label htmlFor="description" className="block text-white font-medium mb-3">
                Description <span className="text-white/50">(optional)</span>
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Describe your token..."
                rows={4}
                className="w-full px-4 py-3 bg-white/10 text-white placeholder-white/50 border border-white/20 rounded-xl focus:border-primary-yellow focus:outline-none transition-colors resize-none"
              />
            </div>

            {/* Initial Supply */}
            <div>
              <label htmlFor="initialSupply" className="block text-white font-medium mb-3">
                Initial Supply
              </label>
              <input
                type="number"
                id="initialSupply"
                name="initialSupply"
                value={formData.initialSupply}
                onChange={handleInputChange}
                placeholder="1000000"
                required
                className="w-full px-4 py-3 bg-white/10 text-white placeholder-white/50 border border-white/20 rounded-xl focus:border-primary-yellow focus:outline-none transition-colors"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-primary-yellow text-primary-dark font-semibold py-4 rounded-xl hover:bg-yellow-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-lg"
            >
              {isSubmitting ? '🔥 Launching Token...' : '🔥 Launch Token'}
            </button>
          </form>

          {/* Info */}
          <div className="mt-8 p-4 bg-white/5 rounded-xl border border-white/10">
            <h3 className="text-white font-semibold mb-2">🔥 Burn Mechanics on Fuel:</h3>
            <ul className="text-white/70 text-sm space-y-1">
              <li>• Launch fee: 0.1 FUEL</li>
              <li>• Powered by Fuel blockchain technology</li>
              <li>• Auto-burn mechanism activated on trading</li>
              <li>• 2% of each trade gets burned forever</li>
              <li>• Ultra-fast transactions with low fees</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateTokenPage;