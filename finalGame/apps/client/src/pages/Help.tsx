import { useTheme } from '../ThemeContext';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function GameHelpPage() {
  const { theme } = useTheme();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('overview');

  // Theme classes
  const containerClasses = theme === 'light' ? 'bg-gray-100' : 'bg-black';
  const cardClasses = theme === 'light' ? 'bg-white' : 'bg-gray-900/60';
  const textClasses = theme === 'light' ? 'text-gray-800' : 'text-yellow-300';
  const borderClasses = theme === 'light' ? 'border-light-txt' : 'border-yellow-300';
  const sectionBgClasses = theme === 'light' ? 'bg-yellow-50' : 'bg-gray-800/40';
  const activeSectionClasses = theme === 'light' ? 'bg-yellow-200 text-yellow-900' : 'bg-yellow-900/70 text-yellow-300';
  const linkClasses = theme === 'light' ? 'text-yellow-700 hover:text-yellow-900' : 'text-yellow-400 hover:text-yellow-200';

  // Navigation sections
  const sections = [
    { id: 'overview', title: 'Game Overview' },
    { id: 'getting-started', title: 'Getting Started' },
    { id: 'gameplay', title: 'Gameplay' },
    { id: 'leveling', title: 'Leveling & Stats' },
    { id: 'troubleshooting', title: 'Troubleshooting' },
    { id: 'faq', title: 'FAQs' }
  ];

  return (
    <div className={`${containerClasses} min-h-screen relative transition-colors duration-300 pb-16`}>
      {/* Back button */}
      <button
        onClick={() => navigate('/main_menu')}
        className={`p-2 rounded-full transition-all transform hover:scale-110 bg-gradient-to-br from-yellow-300 to-yellow-500 shadow-lg absolute left-4 top-4 border-2 border-yellow-600`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-yellow-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
      </button>
      
      <div className="container mx-auto px-4 py-12">
        <div className={`${cardClasses} rounded-lg shadow-xl border-2 ${borderClasses} overflow-hidden transition-colors duration-300`}>
          {/* Header */}
          <div className="p-6 border-b-2 ${borderClasses}">
            <h1 className="text-center text-4xl text-yellow-400 font-[cursive] font-bold">
              Game Help &amp; Support
            </h1>
          </div>

          {/* Content area with navigation */}
          <div className="flex flex-col md:flex-row">
            {/* Navigation sidebar */}
            <div className="md:w-1/4 border-r-0 md:border-r-2 ${borderClasses}">
              <nav className="p-4">
                <ul>
                  {sections.map(section => (
                    <li key={section.id} className="mb-2">
                      <button 
                        onClick={() => setActiveSection(section.id)}
                        className={`w-full text-left p-3 rounded-lg transition-colors font-[cursive] text-lg ${activeSection === section.id ? activeSectionClasses : sectionBgClasses}`}
                      >
                        {section.title}
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            {/* Main content area */}
            <div className="md:w-3/4 p-6 overflow-auto">
              <div className={`${textClasses} prose max-w-none transition-colors duration-300`}>
                {/* Overview Section */}
                {activeSection === 'overview' && (
                  <section>
                    <h2 className="text-3xl font-[cursive] text-yellow-400 mb-4">Game Overview</h2>
                    <p className="mb-4">The Ultimate Last Game is an infinite adventure RPG that lets you create unique characters and explore limitless storylines. Based on Dungeons & Dragons mechanics but streamlined for easy play, it offers:</p>
                    
                    <ul className="list-disc pl-6 mb-6 space-y-2">
                      <li><strong className="text-yellow-400">Character Creation</strong> - Design unique characters with customizable stats</li>
                      <li><strong className="text-yellow-400">AI Dungeon Master</strong> - An adaptive AI that responds to your choices</li>
                      <li><strong className="text-yellow-400">Dynamic Campaigns</strong> - Create adventures in any setting or genre</li>
                      <li><strong className="text-yellow-400">Character Progression</strong> - Level up and improve your character as you play</li>
                      <li><strong className="text-yellow-400">Save & Load</strong> - Continue your adventures whenever you want</li>
                    </ul>

                    <p>No previous D&D experience required—just your imagination!</p>
                  </section>
                )}

                {/* Getting Started Section */}
                {activeSection === 'getting-started' && (
                  <section>
                    <h2 className="text-3xl font-[cursive] text-yellow-400 mb-4">Getting Started</h2>
                    

                    <h3 className="text-2xl font-[cursive] text-yellow-400 mt-6 mb-3">Main Menu</h3>
                    <p className="mb-4">After logging in, you'll see these options:</p>
                    <ul className="list-disc pl-6 mb-6 space-y-2">
                      <li><strong className="text-yellow-400">New Game</strong> - Create a new campaign and character</li>
                      <li><strong className="text-yellow-400">Load Game</strong> - Continue a saved campaign</li>
                      <li><strong className="text-yellow-400">Settings</strong> - Adjust game preferences</li>
                      <li><strong className="text-yellow-400">Help</strong> - You're here now!</li>
                      <li><strong className="text-yellow-400">Quit</strong> - Log out and return to the login screen</li>
                    </ul>
                    
                    <h3 className="text-2xl font-[cursive] text-yellow-400 mt-6 mb-3">Creating a Campaign</h3>
                    <p className="mb-4">When starting a new game, you'll need to:</p>
                    <ol className="list-decimal pl-6 mb-6 space-y-2">
                      <li>Name your campaign</li>
                      <li>Describe your preferred setting and genre</li>
                      <li>Create a character by naming them and allocating 27 stat points across six attributes</li>
                    </ol>
                  </section>
                )}

                {/* Gameplay Section */}
                {activeSection === 'gameplay' && (
                  <section>
                    <h2 className="text-3xl font-[cursive] text-yellow-400 mb-4">Gameplay</h2>
                    
                    <h3 className="text-2xl font-[cursive] text-yellow-400 mt-6 mb-3">Game Interface</h3>
                    <p className="mb-4">The gameplay screen has three main sections:</p>
                    <ul className="list-disc pl-6 mb-6 space-y-2">
                      <li><strong className="text-yellow-400">Left Panel</strong> - Shows your character's name, level, XP, and the Save/Exit button</li>
                      <li><strong className="text-yellow-400">Center Area</strong> - Contains the story and action options provided by the AI</li>
                      <li><strong className="text-yellow-400">Right Panel</strong> - Displays your character's stats</li>
                    </ul>
                    
                    <h3 className="text-2xl font-[cursive] text-yellow-400 mt-6 mb-3">Playing the Game</h3>
                    <p className="mb-4">Each turn, the AI will:</p>
                    <ol className="list-decimal pl-6 mb-6 space-y-2">
                      <li>Describe your current situation or summarize previous actions</li>
                      <li>Provide four options for your next action</li>
                      <li>Determine if your chosen action requires a skill check</li>
                      <li>Narrate the outcome based on your choice and any skill checks</li>
                    </ol>
                    
                    <h3 className="text-2xl font-[cursive] text-yellow-400 mt-6 mb-3">Skill Checks</h3>
                    <p className="mb-4">For challenging actions, you'll make a skill check by:</p>
                    <ol className="list-decimal pl-6 mb-6 space-y-2">
                      <li>Rolling a virtual 20-sided die (1-20 random number)</li>
                      <li>Adding your relevant stat bonus to the roll</li>
                      <li>Comparing the total to the difficulty set by the AI</li>
                    </ol>
                    <p className="mb-4">Success grants full XP, while failure gives partial XP with negative consequences in the story.</p>
                    
                    <div className="bg-yellow-900/20 p-4 rounded-lg border border-yellow-600 mb-6">
                      <p className="font-bold text-yellow-400">Important:</p>
                      <p>Always use the "Save and Exit" button before leaving the game. There is no auto-save feature, so you'll lose progress if you don't save manually!</p>
                    </div>
                  </section>
                )}

                {/* Leveling Section */}
                {activeSection === 'leveling' && (
                  <section>
                    <h2 className="text-3xl font-[cursive] text-yellow-400 mb-4">Leveling & Stats</h2>
                    
                    <h3 className="text-2xl font-[cursive] text-yellow-400 mt-6 mb-3">Character Stats</h3>
                    <p className="mb-4">Your character has six core stats that affect different types of actions:</p>
                    <ul className="list-disc pl-6 mb-6 space-y-2">
                      <li><strong className="text-yellow-400">Strength</strong> - Physical power, lifting, melee combat</li>
                      <li><strong className="text-yellow-400">Dexterity</strong> - Agility, reflexes, stealth, ranged combat</li>
                      <li><strong className="text-yellow-400">Constitution</strong> - Health, endurance, resistance to harm</li>
                      <li><strong className="text-yellow-400">Intelligence</strong> - Knowledge, memory, puzzle-solving</li>
                      <li><strong className="text-yellow-400">Wisdom</strong> - Awareness, intuition, perception</li>
                      <li><strong className="text-yellow-400">Charisma</strong> - Personality, leadership, persuasion, deception</li>
                    </ul>
                    
                    <h3 className="text-2xl font-[cursive] text-yellow-400 mt-6 mb-3">Experience Points (XP)</h3>
                    <p className="mb-4">You gain XP by completing actions in the game. More difficult or risky actions typically award more XP.</p>
                    
                    <h3 className="text-2xl font-[cursive] text-yellow-400 mt-6 mb-3">Leveling Up</h3>
                    <p className="mb-4">Every 100 XP, your character will level up. When this happens:</p>
                    <ol className="list-decimal pl-6 mb-6 space-y-2">
                      <li>A level-up notification will appear</li>
                      <li>You'll receive one additional stat point to allocate</li>
                      <li>You can choose which stat to improve</li>
                    </ol>
                    <p className="mb-4">Higher stats give better bonuses to your rolls, making it easier to succeed at associated actions.</p>
                  </section>
                )}

                {/* Troubleshooting Section */}
                {activeSection === 'troubleshooting' && (
                  <section>
                    <h2 className="text-3xl font-[cursive] text-yellow-400 mb-4">Troubleshooting</h2>
                    
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-2xl font-[cursive] text-yellow-400 mb-2">Game Won't Load</h3>
                        <ul className="list-disc pl-6 space-y-1">
                          <li>Check your internet connection</li>
                          <li>Clear your browser cache and refresh</li>
                          <li>Try a different browser</li>
                        </ul>
                      </div>
                      
                      <div>
                        <h3 className="text-2xl font-[cursive] text-yellow-400 mb-2">Login Issues</h3>
                        <ul className="list-disc pl-6 space-y-1">
                          <li>Double-check your username and password</li>
                          <li>Ensure Caps Lock is off</li>
                          <li>Try creating a new account if you can't recover your password</li>
                        </ul>
                      </div>
                      
                      <div>
                        <h3 className="text-2xl font-[cursive] text-yellow-400 mb-2">Game Freezes or Crashes</h3>
                        <ul className="list-disc pl-6 space-y-1">
                          <li>Refresh your browser tab</li>
                          <li>Close other applications to free up system resources</li>
                          <li>Restart your browser</li>
                        </ul>
                      </div>
                      
                      <div>
                        <h3 className="text-2xl font-[cursive] text-yellow-400 mb-2">Display Issues</h3>
                        <ul className="list-disc pl-6 space-y-1">
                          <li>Adjust your browser zoom settings</li>
                          <li>Try switching between Light and Dark mode</li>
                          <li>Update your browser to the latest version</li>
                        </ul>
                      </div>
                    </div>
                  </section>
                )}

                {/* FAQ Section */}
                {activeSection === 'faq' && (
                  <section>
                    <h2 className="text-3xl font-[cursive] text-yellow-400 mb-6">Frequently Asked Questions</h2>
                    
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-xl font-semibold text-yellow-400 mb-2">Can I play offline?</h3>
                        <p>No, an internet connection is required as the AI processing is done server-side.</p>
                      </div>
                      
                      <div>
                        <h3 className="text-xl font-semibold text-yellow-400 mb-2">What are the system requirements?</h3>
                        <p>The game runs in any modern web browser, so virtually any computer should work.</p>
                      </div>
                      
                      <div>
                        <h3 className="text-xl font-semibold text-yellow-400 mb-2">Can I play with friends?</h3>
                        <p>Currently, the game is single-player only, but multiplayer functionality is planned for future updates.</p>
                      </div>
                      
                      <div>
                        <h3 className="text-xl font-semibold text-yellow-400 mb-2">How do I save my game?</h3>
                        <p>Use the "Save and Exit" button on the left side of the gameplay screen. Remember there's no auto-save!</p>
                      </div>
                      
                      <div>
                        <h3 className="text-xl font-semibold text-yellow-400 mb-2">Can I play on my phone?</h3>
                        <p>While the game has been primarily tested on computers, it should work on any device with a web browser.</p>
                      </div>
                      
                      <div>
                        <h3 className="text-xl font-semibold text-yellow-400 mb-2">What if I forget my password?</h3>
                        <p>Currently, there's no password recovery feature. If you forget your password, you'll need to create a new account.</p>
                      </div>
                      
                      <div>
                        <h3 className="text-xl font-semibold text-yellow-400 mb-2">How do I report a bug?</h3>
                        <p>You can report bugs by sending an email to <a href="mailto:zanebennion@gmail.com" className={`${linkClasses} underline`}>zanebennion@gmail.com</a> with details about the issue.</p>
                      </div>
                    </div>
                  </section>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
