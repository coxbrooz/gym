import React from 'react';
import { Sparkles, Star, Zap } from 'lucide-react';

export const ModernParticles = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {/* Animated particles */}
      <div className="absolute top-1/4 left-1/4 animate-float text-blue-400/30 delay-1s">
        <Sparkles className="h-3 w-3" />
      </div>
      <div className="absolute top-1/3 right-1/4 animate-float text-purple-400/20 delay-2s">
        <Zap className="h-4 w-4" />
      </div>
      <div className="absolute bottom-1/4 left-1/3 animate-float text-cyan-400/25 delay-3s">
        <Star className="h-2 w-2" />
      </div>
      <div className="absolute top-1/2 right-1/3 animate-float text-pink-400/20 delay-4s">
        <Sparkles className="h-3 w-3" />
      </div>
      <div className="absolute bottom-1/3 right-1/4 animate-float text-green-400/30 delay-1-5s">
        <Star className="h-2 w-2" />
      </div>
      
      {/* Gradient orbs */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-br from-blue-200/10 to-purple-200/10 rounded-full animate-morphing filter blur-2xl"></div>
      <div className="absolute bottom-10 right-10 w-40 h-40 bg-gradient-to-br from-cyan-200/10 to-blue-200/10 rounded-full animate-morphing filter blur-2xl animation-delay-2000"></div>
    </div>
  );
};
