'use client';

export default function TestImages() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Image Loading Test</h1>
      
      <div className="space-y-8">
        <div>
          <h2 className="text-lg font-semibold mb-2">Direct Image Test</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm mb-2">ISO Certificate:</p>
              <img 
                src="/iso-9001-2015.jpg" 
                alt="ISO Test" 
                className="w-full h-48 object-contain border border-gray-300 bg-gray-100"
                onLoad={() => console.log('ISO image loaded successfully')}
                onError={(e) => {
                  console.error('ISO image failed to load:', e);
                  alert('ISO image failed to load');
                }}
              />
            </div>
            <div>
              <p className="text-sm mb-2">CE Certificate:</p>
              <img 
                src="/ce-certificate.jpg" 
                alt="CE Test" 
                className="w-full h-48 object-contain border border-gray-300 bg-gray-100"
                onLoad={() => console.log('CE image loaded successfully')}
                onError={(e) => {
                  console.error('CE image failed to load:', e);
                  alert('CE image failed to load');
                }}
              />
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-lg font-semibold mb-2">With Absolute URLs</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm mb-2">ISO Certificate (Absolute):</p>
              <img 
                src="http://localhost:3001/iso-9001-2015.jpg" 
                alt="ISO Test Absolute" 
                className="w-full h-48 object-contain border border-gray-300 bg-gray-100"
                onLoad={() => console.log('ISO image (absolute) loaded successfully')}
                onError={(e) => {
                  console.error('ISO image (absolute) failed to load:', e);
                  alert('ISO image (absolute) failed to load');
                }}
              />
            </div>
            <div>
              <p className="text-sm mb-2">CE Certificate (Absolute):</p>
              <img 
                src="http://localhost:3001/ce-certificate.jpg" 
                alt="CE Test Absolute" 
                className="w-full h-48 object-contain border border-gray-300 bg-gray-100"
                onLoad={() => console.log('CE image (absolute) loaded successfully')}
                onError={(e) => {
                  console.error('CE image (absolute) failed to load:', e);
                  alert('CE image (absolute) failed to load');
                }}
              />
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-lg font-semibold mb-2">Test with Different Approach</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm mb-2">ISO Certificate (With Cache Busting):</p>
              <img 
                src={`/iso-9001-2015.jpg?v=${Date.now()}`} 
                alt="ISO Test Cache Bust" 
                className="w-full h-48 object-contain border border-gray-300 bg-gray-100"
                onLoad={() => console.log('ISO image (cache bust) loaded successfully')}
                onError={(e) => {
                  console.error('ISO image (cache bust) failed to load:', e);
                  alert('ISO image (cache bust) failed to load');
                }}
              />
            </div>
            <div>
              <p className="text-sm mb-2">CE Certificate (With Cache Busting):</p>
              <img 
                src={`/ce-certificate.jpg?v=${Date.now()}`} 
                alt="CE Test Cache Bust" 
                className="w-full h-48 object-contain border border-gray-300 bg-gray-100"
                onLoad={() => console.log('CE image (cache bust) loaded successfully')}
                onError={(e) => {
                  console.error('CE image (cache bust) failed to load:', e);
                  alert('CE image (cache bust) failed to load');
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
