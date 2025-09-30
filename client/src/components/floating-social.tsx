export default function FloatingSocial() {
  return (
    <div className="floating-social fixed right-5 top-1/2 transform -translate-y-1/2 z-[1000] hidden md:block">
      <div className="flex flex-col space-y-4">
        <a 
          href="#" 
          className="w-12 h-12 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 flex items-center justify-center neon-glow hover:scale-110 transition-transform"
          data-testid="button-instagram-floating"
        >
          <i className="fab fa-instagram text-white text-xl"></i>
        </a>
        <a 
          href="#" 
          className="w-12 h-12 rounded-full bg-gradient-to-r from-gray-900 to-gray-700 flex items-center justify-center neon-glow hover:scale-110 transition-transform"
          data-testid="button-tiktok-floating"
        >
          <i className="fab fa-tiktok text-white text-xl"></i>
        </a>
      </div>
    </div>
  );
}
