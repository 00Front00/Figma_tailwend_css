import React from 'react'
import Logo from './assets/logo.png'
import Icon from './assets/icon.png'
import Banner from './assets/img.png'
import Img_1 from './assets/img_1.png'
import Img_2 from './assets/img_2.png'
import Img_3 from './assets/img_3.png'
import Img_4 from './assets/img_4.png'
import DiscountImg from './assets/image.png'
import Kopri from './assets/img_koprik.png'
import Gullar from './assets/img_gullar.png'
import Qala from './assets/img_qala.png'
import Qaychi from './assets/img_qaychi.png'
import Inistagram from './assets/ic-instagram.png'
import Victor from './assets/Vector.png'

function App() {
  return (
    <div className="w-[1000px] mx-auto px-4">
      <nav className="flex items-center justify-between py-3">
        <img src={Logo} alt="Logo" className="w-10 h-10" />

        <ul className="flex gap-8">
          <li><a href="#">Main Page</a></li>
          <li><a href="#">Categories</a></li>
          <li><a href="#">All products</a></li>
          <li><a href="#">All sales</a></li>
        </ul>

        <img src={Icon} alt="Icon" className="w-6 h-6" />
      </nav>

      <section
        style={{ backgroundImage: `url(${Banner})` }}
        className="w-[1000px] h-[380px] bg-cover bg-center flex items-center"
      >
        <div className="px-8">
          <h1 className="text-4xl font-bold text-white mb-5">
            Amazing Discounts on Garden Products!
          </h1>
          <button className="bg-green-600 text-white px-5 py-2 rounded">
            Check out
          </button>
        </div>
      </section>

      <section className="py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold">Categories</h2>
          <button className="border border-gray-300 text-gray-500 text-xs px-3 py-1 rounded">
            <a href="#">All categories</a>
          </button>
        </div>

        <div className="flex justify-between gap-4">
          <div className="text-center w-[230px]">
            <img src={Img_1} alt="Fertilizer" className="w-[230px] h-40 rounded mb-2" />
            <p className="text-sm">Fertilizer</p>
          </div>

          <div className="text-center w-[230px]">
            <img src={Img_2} alt="Protective products" className="w-[230px] h-40 rounded mb-2" />
            <p className="text-sm">Protective products and septic tanks</p>
          </div>

          <div className="text-center w-[230px]">
            <img src={Img_3} alt="Planting material" className="w-[230px] h-40 rounded mb-2" />
            <p className="text-sm">Planting material</p>
          </div>

          <div className="text-center w-[230px]">
            <img src={Img_4} alt="Tools" className="w-[230px] h-40 rounded mb-2" />
            <p className="text-sm">Tools and equipment</p>
          </div>
        </div>
      </section>

      <section className="bg-green-600 rounded-xl pt-6 px-6 my-8 text-white">
        <h2 className="text-3xl font-bold text-center mb-6">
          5% off on the first order
        </h2>

        <div className="flex gap-6 items-end">
          <div className="w-[450px]">
            <img src={DiscountImg} alt="Garden tools" className="w-[450px] h-64" />
          </div>

          <div className="w-[450px] flex flex-col gap-3 pb-6">
            <input
              type="text"
              placeholder="Name"
              className="border border-white rounded px-3 py-2 text-white bg-green-600"
            />
            <input
              type="text"
              placeholder="Phone number"
              className="border border-white rounded px-3 py-2 text-white bg-green-600"
            />
            <input
              type="email"
              placeholder="Email"
              className="border border-white rounded px-3 py-2 text-white bg-green-600"
            />
            <button className="bg-white text-black font-bold py-2 rounded mt-1">
              Get a discount
            </button>
          </div>
        </div>
      </section>


      <section className="py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-4xl font-bold">Sale</h2>
          <button className="border border-gray-300 text-gray-500 text-xs px-3 py-1 rounded">
            All sales
          </button>
        </div>

        <div className="flex justify-between gap-4">

          <div className="w-[230px] border border-gray-200 rounded-lg overflow-hidden">
            <div className="relative">
              <img src={Kopri} alt="" className="w-full h-[145px] object-cover" />
              <span className="absolute top-2 right-2 bg-green-600 text-white text-xs px-2 py-1 rounded">-50%</span>
            </div>
            <div className="p-3">
              <p className="text-sm mb-2">Decorative forged bridge</p>
              <div className="flex items-center gap-3">
                <h3 className="text-2xl font-bold">$500</h3>
                <p className="text-sm text-gray-400 line-through">$1000</p>
              </div>
            </div>
          </div>

          <div className="w-[230px] border border-gray-200 rounded-lg overflow-hidden">
            <div className="relative">
              <img src={Gullar} alt="" className="w-full h-[145px] object-cover" />
              <span className="absolute top-2 right-2 bg-green-600 text-white text-xs px-2 py-1 rounded">-34%</span>
            </div>
            <div className="p-3">
              <p className="text-sm mb-2">Flower basket</p>
              <div className="flex items-center gap-3">
                <h3 className="text-2xl font-bold">$100</h3>
                <p className="text-sm text-gray-400 line-through">$150</p>
              </div>
            </div>
          </div>

          <div className="w-[230px] border border-gray-200 rounded-lg overflow-hidden">
            <div className="relative">
              <img src={Qala} alt="" className="w-full h-[145px] object-cover" />
              <span className="absolute top-2 right-2 bg-green-600 text-white text-xs px-2 py-1 rounded">-25%</span>
            </div>
            <div className="p-3">
              <p className="text-sm mb-2">Aquarium lock</p>
              <div className="flex items-center gap-3">
                <h3 className="text-2xl font-bold">$150</h3>
                <p className="text-sm text-gray-400 line-through">$200</p>
              </div>
            </div>
          </div>

          <div className="w-[230px] border border-gray-200 rounded-lg overflow-hidden">
            <div className="relative">
              <img src={Qaychi} alt="" className="w-full h-[145px] object-cover" />
              <span className="absolute top-2 right-2 bg-green-600 text-white text-xs px-2 py-1 rounded">-17%</span>
            </div>
            <div className="p-3">
              <p className="text-sm mb-2">Secateurs</p>
              <div className="flex items-center gap-3">
                <h3 className="text-2xl font-bold">$199</h3>
                <p className="text-sm text-gray-400 line-through">$240</p>
              </div>
            </div>
          </div>

        </div>
      </section>


      <section className="py-8">
        <h2 className="text-4xl font-bold mb-6">Contact</h2>

        <div className="flex gap-4 mb-4">
          <div className="w-[58%] bg-gray-100 rounded-lg p-5">
            <p className="text-sm text-gray-400 mb-2">Phone</p>
            <h3 className="text-2xl font-bold">+7 (499) 350-66-04</h3>
          </div>


          <div className="w-[40%] bg-gray-100 rounded-lg p-5">
            <p className="text-sm text-gray-400 mb-2">Socials</p>

            <div className="flex gap-3 items-center">
              <img src={Inistagram} alt="Instagram" className="w-6 h-6" />
              <img src={Victor} alt="Vitor" className="w-6 h-6" />
            </div>
          </div>

        </div>

        <div className="flex gap-4">
          <div className="w-[58%] bg-gray-100 rounded-lg p-5">
            <p className="text-sm text-gray-400 mb-2">Address</p>
            <h3 className="text-2xl font-bold">
              Dubininskaya Ulitsa, 96, Moscow, Russia, 115093
            </h3>
          </div>

          <div className="w-[40%] bg-gray-100 rounded-lg p-5">
            <p className="text-sm text-gray-400 mb-2">Working Hours</p>
            <h3 className="text-2xl font-bold">24 hours a day</h3>
          </div>
        </div>
      </section>



      <footer className="w-full mt-6 mb-8">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d2997.141994775915!2d69.2915505!3d41.3057745!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1suz!2s!4v1798047141215!5m2!1suz!2s"
          className="w-full h-[250px] rounded-lg "
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        ></iframe>
      </footer> 


    </div>
  )
}

export default App