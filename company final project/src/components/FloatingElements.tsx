import React from 'react';
import { Sparkles, Zap, Star, Heart } from 'lucide-react';

export const FloatingElements = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Floating sparkles */}
      <div className="absolute top-1/4 left-1/4 animate-float text-blue-400 opacity-30">
        <Sparkles className="h-4 w-4" />
      </div>
      <div className="absolute top-1/3 right-1/4 animate-float text-purple-400 opacity-20 delay-1s">
        <Zap className="h-5 w-5" />
      </div>
      <div className="absolute bottom-1/4 left-1/3 animate-float text-yellow-400 opacity-25 delay-2s">
        <Star className="h-3 w-3" />
      </div>
      <div className="absolute top-1/2 right-1/3 animate-float text-pink-400 opacity-20 delay-3s">
        <Heart className="h-4 w-4" />
      </div>
      <div className="absolute bottom-1/3 right-1/4 animate-float text-green-400 opacity-30 delay-4s">
        <Sparkles className="h-3 w-3" />
      </div>
      
      {/* Floating circles */}
      <div className="absolute top-1/5 left-1/5 w-2 h-2 bg-blue-300 rounded-full animate-blob opacity-20"></div>
      <div className="absolute top-2/3 right-1/5 w-3 h-3 bg-purple-300 rounded-full animate-blob opacity-15 delay-2s"></div>
      <div className="absolute bottom-1/5 left-1/2 w-1 h-1 bg-yellow-300 rounded-full animate-blob opacity-25 delay-1-5s"></div>
      
      {/* Gradient orbs */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-gradient-to-br from-blue-200 to-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-blob"></div>
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-br from-green-200 to-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-blob animation-delay-4000"></div>
    </div>
  );
};
