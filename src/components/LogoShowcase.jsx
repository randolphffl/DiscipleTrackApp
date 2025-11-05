import Logo from './Logo';

/**
 * Logo Showcase Component
 * Displays the DiscipleTrack logo in different variants and sizes
 * Use this for branding guidelines and logo exports
 */
function LogoShowcase() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto space-y-12">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">DiscipleTrack Logo</h1>
          <p className="text-gray-600">
            A fish hook forming the Ichthys (Christian fish symbol) with an integrated cross,
            symbolizing "fishers of men" - evangelism and discipleship.
          </p>
        </div>

        {/* Color Variants */}
        <div className="space-y-8">
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Color Variant</h2>
            <p className="text-sm text-gray-600 mb-4">
              Navy Blue (#0A2540) and Soft Gold (#D4AF37)
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="card text-center">
                <Logo className="w-16 h-16 mx-auto mb-2" variant="color" />
                <p className="text-sm text-gray-600">64px</p>
              </div>
              <div className="card text-center">
                <Logo className="w-24 h-24 mx-auto mb-2" variant="color" />
                <p className="text-sm text-gray-600">96px</p>
              </div>
              <div className="card text-center">
                <Logo className="w-32 h-32 mx-auto mb-2" variant="color" />
                <p className="text-sm text-gray-600">128px</p>
              </div>
              <div className="card text-center">
                <Logo className="w-48 h-48 mx-auto mb-2" variant="color" />
                <p className="text-sm text-gray-600">192px</p>
              </div>
            </div>
          </div>

          {/* White Variant */}
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">White Variant</h2>
            <p className="text-sm text-gray-600 mb-4">For dark backgrounds</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="bg-gray-900 rounded-lg p-6 text-center">
                <Logo className="w-16 h-16 mx-auto mb-2" variant="white" />
                <p className="text-sm text-gray-300">64px</p>
              </div>
              <div className="bg-primary-600 rounded-lg p-6 text-center">
                <Logo className="w-24 h-24 mx-auto mb-2" variant="white" />
                <p className="text-sm text-gray-100">96px</p>
              </div>
              <div className="bg-gradient-to-br from-primary-600 to-purple-600 rounded-lg p-6 text-center">
                <Logo className="w-32 h-32 mx-auto mb-2" variant="white" />
                <p className="text-sm text-gray-100">128px</p>
              </div>
              <div className="bg-gray-800 rounded-lg p-6 text-center">
                <Logo className="w-48 h-48 mx-auto mb-2" variant="white" />
                <p className="text-sm text-gray-200">192px</p>
              </div>
            </div>
          </div>

          {/* Dark/Monochrome Variant */}
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Monochrome Variant</h2>
            <p className="text-sm text-gray-600 mb-4">Single color version</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="card text-center">
                <Logo className="w-16 h-16 mx-auto mb-2" variant="dark" />
                <p className="text-sm text-gray-600">64px</p>
              </div>
              <div className="card text-center">
                <Logo className="w-24 h-24 mx-auto mb-2" variant="dark" />
                <p className="text-sm text-gray-600">96px</p>
              </div>
              <div className="card text-center">
                <Logo className="w-32 h-32 mx-auto mb-2" variant="dark" />
                <p className="text-sm text-gray-600">128px</p>
              </div>
              <div className="card text-center">
                <Logo className="w-48 h-48 mx-auto mb-2" variant="dark" />
                <p className="text-sm text-gray-600">192px</p>
              </div>
            </div>
          </div>
        </div>

        {/* Design Elements */}
        <div className="card">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Design Elements</h2>
          <div className="space-y-3 text-gray-700">
            <div className="flex items-start gap-3">
              <span className="text-2xl">🎣</span>
              <div>
                <p className="font-semibold">Fish Hook Shape</p>
                <p className="text-sm text-gray-600">
                  The main outline forms a fishing hook, symbolizing "fishers of men" (Matthew 4:19)
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">🐟</span>
              <div>
                <p className="font-semibold">Ichthys (Fish Symbol)</p>
                <p className="text-sm text-gray-600">
                  The curved shape subtly forms the Christian fish symbol, representing faith and evangelism
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">✝️</span>
              <div>
                <p className="font-semibold">Integrated Cross</p>
                <p className="text-sm text-gray-600">
                  A cross is integrated at the top (the "eye" of the hook), representing Christ at the center
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">💛</span>
              <div>
                <p className="font-semibold">Flowing Connection Lines</p>
                <p className="text-sm text-gray-600">
                  Internal curves suggest care, connection, and the journey of discipleship
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Color Palette */}
        <div className="card">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Color Palette</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="w-full h-24 rounded-lg mb-2" style={{ backgroundColor: '#0A2540' }}></div>
              <p className="font-semibold text-gray-900">Navy Blue</p>
              <p className="text-sm text-gray-600">#0A2540</p>
              <p className="text-xs text-gray-500">Primary - Trust, Depth, Spirituality</p>
            </div>
            <div className="text-center">
              <div className="w-full h-24 rounded-lg mb-2" style={{ backgroundColor: '#D4AF37' }}></div>
              <p className="font-semibold text-gray-900">Soft Gold</p>
              <p className="text-sm text-gray-600">#D4AF37</p>
              <p className="text-xs text-gray-500">Accent - Value, Light, Hope</p>
            </div>
            <div className="text-center">
              <div className="w-full h-24 rounded-lg mb-2 border-2 border-gray-300" style={{ backgroundColor: '#FFFFFF' }}></div>
              <p className="font-semibold text-gray-900">White</p>
              <p className="text-sm text-gray-600">#FFFFFF</p>
              <p className="text-xs text-gray-500">For dark backgrounds</p>
            </div>
          </div>
        </div>

        {/* Usage Guidelines */}
        <div className="card">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Usage Guidelines</h2>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span>Use the color variant on light backgrounds for primary branding</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span>Use the white variant on dark or colored backgrounds</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span>Maintain clear space around the logo equal to the height of the cross</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span>Minimum size: 32px for digital, 0.5 inch for print</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-red-600 font-bold">✗</span>
              <span>Don't distort, rotate, or modify the logo proportions</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-red-600 font-bold">✗</span>
              <span>Don't change the colors except to white or monochrome variants</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default LogoShowcase;
