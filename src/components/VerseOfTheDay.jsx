import { useState, useEffect } from 'react';
import { BookOpen, RefreshCw } from 'lucide-react';

function VerseOfTheDay() {
  const [verse, setVerse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Curated list of encouraging verses for campus ministry (NKJV)
  const verses = [
    {
      text: "Go therefore and make disciples of all the nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit, teaching them to observe all things that I have commanded you; and lo, I am with you always, even to the end of the age.",
      reference: "Matthew 28:19-20 NKJV",
      theme: "Great Commission"
    },
    {
      text: "Follow Me, and I will make you fishers of men.",
      reference: "Matthew 4:19 NKJV",
      theme: "Calling"
    },
    {
      text: "For God so loved the world that He gave His only begotten Son, that whoever believes in Him should not perish but have everlasting life.",
      reference: "John 3:16 NKJV",
      theme: "Gospel"
    },
    {
      text: "I can do all things through Christ who strengthens me.",
      reference: "Philippians 4:13 NKJV",
      theme: "Strength"
    },
    {
      text: "Trust in the Lord with all your heart, and lean not on your own understanding; in all your ways acknowledge Him, and He shall direct your paths.",
      reference: "Proverbs 3:5-6 NKJV",
      theme: "Trust"
    },
    {
      text: "And let us consider one another in order to stir up love and good works, not forsaking the assembling of ourselves together, as is the manner of some, but exhorting one another, and so much the more as you see the Day approaching.",
      reference: "Hebrews 10:24-25 NKJV",
      theme: "Fellowship"
    },
    {
      text: "But you shall receive power when the Holy Spirit has come upon you; and you shall be witnesses to Me in Jerusalem, and in all Judea and Samaria, and to the end of the earth.",
      reference: "Acts 1:8 NKJV",
      theme: "Witness"
    },
    {
      text: "For I am not ashamed of the gospel of Christ, for it is the power of God to salvation for everyone who believes, for the Jew first and also for the Greek.",
      reference: "Romans 1:16 NKJV",
      theme: "Gospel Power"
    },
    {
      text: "How then shall they call on Him in whom they have not believed? And how shall they believe in Him of whom they have not heard? And how shall they hear without a preacher?",
      reference: "Romans 10:14 NKJV",
      theme: "Evangelism"
    },
    {
      text: "Let your light so shine before men, that they may see your good works and glorify your Father in heaven.",
      reference: "Matthew 5:16 NKJV",
      theme: "Witness"
    },
    {
      text: "Be anxious for nothing, but in everything by prayer and supplication, with thanksgiving, let your requests be made known to God; and the peace of God, which surpasses all understanding, will guard your hearts and minds through Christ Jesus.",
      reference: "Philippians 4:6-7 NKJV",
      theme: "Peace"
    },
    {
      text: "I have been crucified with Christ; it is no longer I who live, but Christ lives in me; and the life which I now live in the flesh I live by faith in the Son of God, who loved me and gave Himself for me.",
      reference: "Galatians 2:20 NKJV",
      theme: "Identity"
    },
    {
      text: "Therefore, if anyone is in Christ, he is a new creation; old things have passed away; behold, all things have become new.",
      reference: "2 Corinthians 5:17 NKJV",
      theme: "New Life"
    },
    {
      text: "Be strong and of good courage; do not be afraid, nor be dismayed, for the Lord your God is with you wherever you go.",
      reference: "Joshua 1:9 NKJV",
      theme: "Courage"
    },
    {
      text: "The Lord is my shepherd; I shall not want. He makes me to lie down in green pastures; He leads me beside the still waters. He restores my soul.",
      reference: "Psalm 23:1-3 NKJV",
      theme: "Comfort"
    },
    {
      text: "Love suffers long and is kind; love does not envy; love does not parade itself, is not puffed up; does not behave rudely, does not seek its own, is not provoked, thinks no evil.",
      reference: "1 Corinthians 13:4-5 NKJV",
      theme: "Love"
    },
    {
      text: "But the fruit of the Spirit is love, joy, peace, longsuffering, kindness, goodness, faithfulness, gentleness, self-control. Against such there is no law.",
      reference: "Galatians 5:22-23 NKJV",
      theme: "Fruit of the Spirit"
    },
    {
      text: "And we know that all things work together for good to those who love God, to those who are the called according to His purpose.",
      reference: "Romans 8:28 NKJV",
      theme: "Providence"
    },
    {
      text: "Casting all your care upon Him, for He cares for you.",
      reference: "1 Peter 5:7 NKJV",
      theme: "Care"
    },
    {
      text: "The Lord is near to those who have a broken heart, and saves such as have a contrite spirit.",
      reference: "Psalm 34:18 NKJV",
      theme: "Comfort"
    }
  ];

  const getVerseForToday = () => {
    // Use the day of the year to select a verse (ensures same verse all day)
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    const diff = now - start;
    const oneDay = 1000 * 60 * 60 * 24;
    const dayOfYear = Math.floor(diff / oneDay);
    
    const index = dayOfYear % verses.length;
    return verses[index];
  };

  useEffect(() => {
    try {
      const todaysVerse = getVerseForToday();
      setVerse(todaysVerse);
      setLoading(false);
    } catch (err) {
      setError('Unable to load verse');
      setLoading(false);
    }
  }, []);

  const refreshVerse = () => {
    // Get a random verse (for manual refresh)
    const randomIndex = Math.floor(Math.random() * verses.length);
    setVerse(verses[randomIndex]);
  };

  if (loading) {
    return (
      <div className="card">
        <div className="flex items-center gap-3 mb-3">
          <BookOpen className="w-5 h-5 text-primary-600" />
          <h3 className="text-lg font-semibold text-gray-900">Verse of the Day</h3>
        </div>
        <p className="text-gray-500 text-sm">Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="card">
        <div className="flex items-center gap-3 mb-3">
          <BookOpen className="w-5 h-5 text-primary-600" />
          <h3 className="text-lg font-semibold text-gray-900">Verse of the Day</h3>
        </div>
        <p className="text-red-600 text-sm">{error}</p>
      </div>
    );
  }

  return (
    <div className="card bg-gradient-to-br from-primary-50 to-purple-50 border-l-4 border-primary-600">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
          <div className="bg-primary-600 text-white p-2 rounded-lg">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Verse of the Day</h3>
            {verse?.theme && (
              <p className="text-xs text-gray-600">{verse.theme}</p>
            )}
          </div>
        </div>
        <button
          onClick={refreshVerse}
          className="p-2 text-gray-400 hover:text-primary-600 transition-colors"
          title="Get another verse"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      <blockquote className="border-l-4 border-primary-600 pl-4 mb-3">
        <p className="text-gray-800 italic leading-relaxed">
          "{verse?.text}"
        </p>
      </blockquote>

      <p className="text-right text-sm font-semibold text-primary-700">
        — {verse?.reference}
      </p>
    </div>
  );
}

export default VerseOfTheDay;
