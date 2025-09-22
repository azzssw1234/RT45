import React, { useState, useCallback } from 'react';
import { generateGiftIdeas } from './services/geminiService';
import type { GiftSuggestion, UserInput } from './types';
import { OCCASIONS, AGE_GROUPS, BUDGETS } from './constants';
import Header from './components/Header';
import Footer from './components/Footer';
import GiftCard from './components/GiftCard';
import LoadingSpinner from './components/LoadingSpinner';

const App: React.FC = () => {
  const [userInput, setUserInput] = useState<UserInput>({
    occasion: 'ذكرى سنوية',
    age: '20-30',
    gender: 'أنثى',
    interests: 'القراءة، السفر، والموسيقى',
    budget: '50-100'
  });
  const [suggestions, setSuggestions] = useState<GiftSuggestion[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setUserInput(prev => ({ ...prev, [name]: value }));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setSuggestions([]);

    try {
      const results = await generateGiftIdeas(userInput);
      setSuggestions(results);
    } catch (err) {
      setError('عفواً، حدث خطأ أثناء البحث عن الهدايا. الرجاء المحاولة مرة أخرى.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 text-gray-800">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8">
        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-6 md:p-10 border border-gray-200">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900">أوجد الهدية المثالية</h2>
            <p className="text-gray-600 mt-2">أدخل بعض التفاصيل وسيقوم الذكاء الاصطناعي باقتراح أفضل الهدايا لك.</p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="occasion" className="block text-sm font-semibold text-gray-700 mb-2">المناسبة</label>
                <select id="occasion" name="occasion" value={userInput.occasion} onChange={handleInputChange} className="w-full p-3 bg-gray-100 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition">
                  {OCCASIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="budget" className="block text-sm font-semibold text-gray-700 mb-2">الميزانية (بالريال السعودي)</label>
                <select id="budget" name="budget" value={userInput.budget} onChange={handleInputChange} className="w-full p-3 bg-gray-100 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition">
                  {BUDGETS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="age" className="block text-sm font-semibold text-gray-700 mb-2">الفئة العمرية</label>
                <select id="age" name="age" value={userInput.age} onChange={handleInputChange} className="w-full p-3 bg-gray-100 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition">
                  {AGE_GROUPS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="gender" className="block text-sm font-semibold text-gray-700 mb-2">الجنس</label>
                <select id="gender" name="gender" value={userInput.gender} onChange={handleInputChange} className="w-full p-3 bg-gray-100 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition">
                  <option>أنثى</option>
                  <option>ذكر</option>
                  <option>غير محدد</option>
                </select>
              </div>
            </div>
            <div>
              <label htmlFor="interests" className="block text-sm font-semibold text-gray-700 mb-2">اهتمامات الشخص (مثال: رياضة، تقنية، فنون)</label>
              <textarea id="interests" name="interests" value={userInput.interests} onChange={handleInputChange} rows={3} className="w-full p-3 bg-gray-100 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition" placeholder="اكتب الاهتمامات هنا..."></textarea>
            </div>
            <button type="submit" disabled={isLoading} className="w-full bg-purple-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-purple-700 focus:outline-none focus:ring-4 focus:ring-purple-300 transition-all duration-300 disabled:bg-purple-300 flex items-center justify-center">
              {isLoading ? <LoadingSpinner /> : 'اقترح هدية!'}
            </button>
          </form>
        </div>

        <div className="mt-12">
          {error && <div className="text-center text-red-500 bg-red-100 p-4 rounded-lg">{error}</div>}
          {suggestions.length > 0 && (
            <div>
              <h3 className="text-2xl font-bold text-center mb-8">🎁 اقتراحاتنا لك 🎁</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {suggestions.map((gift, index) => (
                  <GiftCard key={index} gift={gift} />
                ))}
              </div>
            </div>
          )}
          {!isLoading && !error && suggestions.length === 0 && (
             <div className="text-center text-gray-500 mt-16">
                <p>املأ النموذج أعلاه لبدء البحث عن هديتك المثالية.</p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;