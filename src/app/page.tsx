'use client';
import { SearchBar, CardColor, ModalColor } from '../components';
import { useColorFilter, useColorModal } from '../hooks';

export default function Home() {
  const { searchTerm, setSearchTerm, filteredColors } = useColorFilter();
  const { isModalOpen, selectedColor, openModal, closeModal } = useColorModal();

  return (
    <div className="flex justify-center items-center min-h-[100vh] bg-gray-50 py-[100px]">
      <div className="w-[70%]">
        <h1 className="text-7xl text-gray-600 font-bold text-center mb-10">Color Search</h1>

        {/* SEARCH BAR CODE */}
        <SearchBar value={searchTerm} onChange={setSearchTerm} />
        
        {/* CODE THAT DISPLAYS COLORS GROUPED BY NAME */}
        {filteredColors.length > 0 ? (
          <div className='mt-8 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4'>
            {filteredColors.map((color, index) => (
              <div key={color.hex + index} className="flex justify-center items-center">
                <CardColor 
                  name={color.name}
                  hex={color.hex}
                  rgb={color.rgb}
                  onClick={openModal}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-8 text-center">
            <p className="text-gray-500 text-lg">No results found</p>
          </div>
        )}
      </div>
      
      <ModalColor 
        isOpen={isModalOpen}
        onClose={closeModal}
        color={selectedColor}
      />
    </div>
  );
}