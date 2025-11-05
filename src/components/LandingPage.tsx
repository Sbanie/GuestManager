import { Calendar, MapPin, Users, Shield, Clock, Award, Heart } from 'lucide-react';
import { eventImages } from '../lib/images';

interface LandingPageProps {
  onRSVPClick: () => void;
  onAdminClick: () => void;
}

export default function LandingPage({ onRSVPClick, onAdminClick }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#5B1E8C] via-[#7B2D9E] to-[#C6148C]">
      <nav className="bg-black bg-opacity-40 backdrop-blur-sm border-b border-white border-opacity-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="text-white">
              <h1 className="text-2xl font-bold">Good Men Foundation</h1>
              <p className="text-sm text-gray-300">Leading With Humanity to End GBVF</p>
            </div>
            <button
              onClick={onAdminClick}
              className="flex items-center space-x-2 text-white hover:text-gray-300 transition"
            >
              <Shield className="w-5 h-5" />
              <span>Admin</span>
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div
          className="relative text-center mb-12 bg-cover bg-center rounded-3xl overflow-hidden"
          style={{
            backgroundImage: 'url(/image.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-[#5B1E8C]/95 via-[#7B2D9E]/90 to-[#5B1E8C]/95"></div>
          <div className="relative z-10 py-16 px-6">
            <div className="mb-4">
              <span className="inline-block bg-[#F7A541] text-white text-sm font-bold px-4 py-2 rounded-full">
                16 DAYS OF ACTIVISM FOR NO VIOLENCE AGAINST WOMEN AND CHILDREN - OFFICIAL LAUNCH
              </span>
            </div>
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-4">
              BUSINESS UNITE AGAINST
            </h2>
            <h2 className="text-6xl md:text-7xl font-bold text-white mb-6">
              GBVF
            </h2>
            <p className="text-3xl font-bold text-[#F7A541] mb-2">
              BEYOND COMPLIANCE
            </p>
            <p className="text-4xl font-bold text-white mb-8">
              LEADING WITH HUMANITY
            </p>
            <p className="text-2xl italic text-[#F7A541] mb-12">
              to end GBVF
            </p>

            <div className="bg-black bg-opacity-40 backdrop-blur-md rounded-2xl p-8 border border-white border-opacity-20 max-w-5xl mx-auto">
              <p className="text-white text-lg text-center leading-relaxed">
                Where influence meets integrity and leadership answers humanity's call.
                An evening of a powerful gathering of change makers committed to ending
                gender-based violence. Together, we rise beyond business to build a nation
                grounded in dignity, safety, and compassion.
              </p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white bg-opacity-10 backdrop-blur-md rounded-2xl p-8 border border-white border-opacity-20 hover:bg-opacity-15 transition-all duration-300">
            <div className="flex items-center space-x-4 mb-6">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#F7A541] to-[#FF8C00] flex items-center justify-center">
                <Users className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">Gala Dinner</h3>
                <p className="text-[#F7A541] font-semibold">PANELIST</p>
              </div>
            </div>

            <div className="bg-white bg-opacity-10 rounded-lg p-4 mb-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="bg-gradient-to-br from-[#F7A541] to-[#FF8C00] rounded-lg p-1 mb-3">
                    <div className="bg-gray-200 rounded-lg aspect-[3/4] flex items-center justify-center overflow-hidden">
                      <img
                        src={eventImages.kingMisuzulu}
                        alt="His Majesty King Misuzulu kaZwelithini"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <p className="text-[#F7A541] font-bold text-sm">His Majesty King Misuzulu kaZwelithini</p>
                  <p className="text-white text-xs">Zulu Monarch and Chief Patron of The GoodMen Foundation</p>
                </div>
                <div className="text-center">
                  <div className="bg-gradient-to-br from-[#F7A541] to-[#FF8C00] rounded-lg p-1 mb-3">
                    <div className="bg-gray-200 rounded-lg aspect-[3/4] flex items-center justify-center overflow-hidden">
                      <img
                        src={eventImages.deputyPresident}
                        alt="His Excellency Deputy President Paul Mashatile"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <p className="text-[#F7A541] font-bold text-sm">His Excellency Deputy President Paul Mashatile</p>
                  <p className="text-white text-xs">Deputy President of the Republic of South Africa</p>
                </div>
              </div>
            </div>

            <div className="space-y-4 text-gray-200 mb-6">
              <div className="flex items-start space-x-3">
                <Calendar className="w-5 h-5 mt-1 flex-shrink-0 text-[#F7A541]" />
                <div>
                  <p className="font-semibold text-white">28 November 2025</p>
                  <p className="text-sm text-gray-300">Friday Evening</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Clock className="w-5 h-5 mt-1 flex-shrink-0 text-[#F7A541]" />
                <div>
                  <p className="font-semibold text-white">6:00 PM to 9:00 PM</p>
                  <p className="text-sm text-gray-300">Cocktail Reception & Dinner</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 mt-1 flex-shrink-0 text-[#F7A541]" />
                <div>
                  <p className="font-semibold text-white">Sandton Convention Centre</p>
                  <p className="text-sm text-gray-300">Johannesburg, South Africa</p>
                </div>
              </div>
            </div>

            <div className="bg-[#F7A541] rounded-lg p-6 mb-6">
              <h4 className="text-[#5B1E8C] font-bold text-lg mb-4 text-center">TABLE PRICING</h4>
              <div className="space-y-3">
                <div className="bg-white rounded-lg p-3">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-[#5B1E8C] font-bold">TIER 1 TABLES</p>
                      <p className="text-gray-600 text-sm">Limited to 10 Tables</p>
                    </div>
                    <p className="text-[#5B1E8C] text-2xl font-bold">R75,000</p>
                  </div>
                </div>
                <div className="bg-white rounded-lg p-3">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-[#5B1E8C] font-bold">TIER 2 TABLES</p>
                      <p className="text-gray-600 text-sm">Limited to 20 Tables</p>
                    </div>
                    <p className="text-[#5B1E8C] text-2xl font-bold">R50,000</p>
                  </div>
                </div>
                <div className="bg-white rounded-lg p-3">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-[#5B1E8C] font-bold">TIER 3 TABLES</p>
                      <p className="text-gray-600 text-sm">Limited to 10 Tables</p>
                    </div>
                    <p className="text-[#5B1E8C] text-2xl font-bold">R25,000</p>
                  </div>
                </div>
              </div>
              <p className="text-[#5B1E8C] text-sm font-semibold text-center mt-4">
                NB: All Proceeds of table sales will be allocated to programs that fight GBVF.
              </p>
            </div>

            <div className="bg-white bg-opacity-10 rounded-lg p-4">
              <p className="text-white font-semibold mb-2">Contact Sales Team:</p>
              <p className="text-[#F7A541] font-bold">Ms. Thembeka Ndlovu</p>
              <p className="text-white text-sm">Cell: 060 317 4887</p>
              <p className="text-white text-sm">Email: GalaDinner1@thegoodmenfoundation.org</p>
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-white bg-opacity-10 backdrop-blur-md rounded-2xl p-8 border border-white border-opacity-20 hover:bg-opacity-15 transition-all duration-300">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#F7A541] to-[#C6148C] flex items-center justify-center">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">Men Unite March</h3>
                  <p className="text-[#F7A541] font-semibold">4TH ANNUAL</p>
                </div>
              </div>

              <div className="mb-6">
                <div className="bg-white bg-opacity-10 rounded-lg p-2 mb-4">
                  <div className="bg-gray-200 rounded-lg aspect-video flex items-center justify-center overflow-hidden">
                    <img
                      src={eventImages.marchHero}
                      alt="Men Unite March"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <p className="text-3xl font-bold text-[#F7A541] mb-2">UYAMEMEZA</p>
                <p className="text-2xl font-bold text-white mb-2">OKANDABA</p>
                <p className="text-white text-sm">His Majesty King Misuzulu kaZwelithini Speaks</p>
              </div>

              <div className="space-y-4 text-gray-200 mb-6">
                <div className="flex items-start space-x-3">
                  <Calendar className="w-5 h-5 mt-1 flex-shrink-0 text-[#F7A541]" />
                  <div>
                    <p className="font-semibold text-white">Saturday, 29 November 2025</p>
                    <p className="text-sm text-gray-300">Morning March</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Clock className="w-5 h-5 mt-1 flex-shrink-0 text-[#F7A541]" />
                  <div>
                    <p className="font-semibold text-white">Assemble Time: 9:00 AM</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 mt-1 flex-shrink-0 text-[#F7A541]" />
                  <div>
                    <p className="font-semibold text-white">Assembly Point:</p>
                    <p className="text-sm text-gray-300">Fihla Street, Assemblies of God Sportfield, Zola, Soweto, Johannesburg</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 mt-1 flex-shrink-0 text-[#F7A541]" />
                  <div>
                    <p className="font-semibold text-white">End Point:</p>
                    <p className="text-sm text-gray-300">Gumede Street, Elka Stadium, Soweto, Johannesburg</p>
                  </div>
                </div>
              </div>

              <div className="bg-white bg-opacity-10 rounded-lg p-4 mb-6">
                <p className="text-white font-semibold mb-2">Participant Groups:</p>
                <div className="grid grid-cols-2 gap-2 text-sm text-gray-300">
                  <div>• Civil Society</div>
                  <div>• Faith-Based</div>
                  <div>• Student Groups</div>
                  <div>• Amabutho</div>
                  <div>• Corporate Partners</div>
                  <div>• Individuals</div>
                </div>
              </div>

              <p className="text-gray-300 text-sm">
                Join 5,000 men from across South Africa in a powerful demonstration of solidarity.
                Stand together with community leaders, faith groups, and organizations.
              </p>
            </div>

            <div className="bg-gradient-to-r from-[#5B1E8C] to-[#C6148C] backdrop-blur-md rounded-2xl p-8 border border-white border-opacity-20">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-16 h-16 rounded-full bg-[#F7A541] flex items-center justify-center">
                  <Heart className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-[#F7A541]">LEGACY PROJECT</h3>
                  <p className="text-white text-sm">Student Safety Tracking Devices for 400 University Students</p>
                </div>
              </div>

              <div className="bg-white bg-opacity-10 rounded-lg p-2 mb-6">
                <div className="bg-gray-200 rounded-lg aspect-video flex items-center justify-center overflow-hidden">
                  <img
                    src={eventImages.safetyDevice}
                    alt="Safety Tracking Device"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <p className="text-white mb-4 leading-relaxed">
                As part of the Business Unite Against GBVF Gala Dinner, the GoodMen Foundation,
                in collaboration with the Department of Women, Youth and Persons with Disabilities,
                corporate partners, and public institutions, will implement a <span className="text-[#F7A541] font-bold">Legacy Project
                that provides 400 university students with state-of-the-art Safety Tracking Devices.</span>
              </p>

              <p className="text-white mb-4">
                <span className="text-[#F7A541] font-bold">These devices are designed to enhance student safety
                both on and off campus,</span> offering real-time tracking, emergency response capabilities,
                and incident reporting features that help prevent GBVF-related risks.
              </p>

              <p className="text-white mb-4">
                This initiative represents a practical and measurable intervention that aligns with
                the National Call to Action Against Gender-Based Violence and Femicide (GBVF).
              </p>

              <p className="text-white">
                It demonstrates the collective commitment of <span className="text-[#F7A541] font-bold">government, business,
                and civil society to invest in sustainable, technology-driven safety solutions</span> that
                protect and empower young people, ensuring they can pursue their education in safety and confidence.
              </p>
            </div>
          </div>
        </div>

        <div className="text-center mb-12">
          <button
            onClick={onRSVPClick}
            className="bg-gradient-to-r from-[#F7A541] to-[#FF8C00] hover:from-[#FF8C00] hover:to-[#F7A541] text-white text-xl font-bold px-12 py-4 rounded-xl shadow-2xl transform hover:scale-105 transition-all duration-200"
          >
            Register Your RSVP
          </button>
          <p className="text-gray-300 mt-4 text-sm">
            Secure your spot at one or both events
          </p>
        </div>

        <div className="bg-black bg-opacity-40 backdrop-blur-md rounded-xl p-8 border border-white border-opacity-10">
          <h3 className="text-2xl font-bold text-[#F7A541] mb-6 text-center">
            Supported By Our Partners
          </h3>
          <div className="flex flex-wrap justify-center items-center gap-8 text-white text-lg">
            <div className="text-center">
              <p className="font-bold">The GoodMen</p>
              <p className="text-sm text-[#F7A541]">Foundation</p>
            </div>
            <div className="text-center">
                <img
                        src={eventImages.kingMisuzulu}
                        alt="His Majesty King Misuzulu kaZwelithini"
                        className="w-full h-full object-cover"
                      />
              <p className="font-bold">South African</p>
              <p className="text-sm text-[#F7A541]">Government</p>
            </div>
            <div className="text-center">
                <img
                        src={eventImages.kingMisuzulu}
                        alt="His Majesty King Misuzulu kaZwelithini"
                        className="w-full h-full object-thumb"
                      />
              <p className="font-bold">GBVF</p>
              <p className="text-sm text-[#F7A541]">National Council</p>
            </div>
            <div className="text-center">
                <img
                        src={eventImages.kingMisuzulu}
                        alt="His Majesty King Misuzulu kaZwelithini"
                        className="w-full h-full object-cover"
                      />
              <p className="font-bold">TECSA</p>
              <p className="text-sm text-[#F7A541]">Tourism</p>
            </div>
            <div className="text-center">
                <img
                        src={eventImages.kingMisuzulu}
                        alt="His Majesty King Misuzulu kaZwelithini"
                        className="w-full h-full object-cover"
                      />
              <p className="font-bold">G20</p>
              <p className="text-sm text-[#F7A541]">South Africa 2025</p>
            </div>
          </div>
        </div>
      </div>

      <footer className="bg-black bg-opacity-50 border-t border-white border-opacity-10 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400 text-sm">
            &copy; 2025 Good Men Foundation. All rights reserved.
          </p>
          <p className="text-gray-500 text-xs mt-2">
            POPIA Compliant | Data Protected
          </p>
        </div>
      </footer>
    </div>
  );
}
