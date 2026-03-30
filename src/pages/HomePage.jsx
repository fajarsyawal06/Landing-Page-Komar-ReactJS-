import HeroImage from '../assets/images/FotoKomar.png'
import AboutImage from '../assets/images/OutletKomar.png'

import produk1 from '../assets/images/produk1.png'
import produk2 from '../assets/images/produk2.png'
import produk3 from '../assets/images/produk3.png'
import produk4 from '../assets/images/produk4.png'
import produk5 from '../assets/images/produk5.png'
import produk6 from '../assets/images/produk6.png'

const HomePage = () => {
    return (
        <div className="homepage pb-10">
            <div className="container mx-auto px-4">
                <div className="hero grid md:grid-cols-2 grid-cols-1 items-center gap-20 pt-32">
                    <div className="box">
                        <h1 className="lg:text-5xl/tight text-3xl font-medium mb-7 text-teal-400">Kopi yang Selalu Siap Menemani <span className="font-blod text-black">Komar.</span></h1>
                        <p className="text-base/8 mb-7">Nikmati kopi berkualitas dengan rasa konsisten di setiap gelas, Praktis dibawa, nikmati dan dinikmati kapan saja, di mana saja.</p>
                        <a href="#about" className="bg-teal-400 hover:bg-teal-500 transition-all py-2 px-4 text-white shadow rounded-full">Tentang Kami <i className="ri-eye-line ms-1"></i></a>
                    </div>
                    <div className="box">
                        <img src={HeroImage} alt="Hero Image" className='md:w-full w-[400px] mx-auto md:m-0 rounded-2xl' />
                    </div>
                </div>

                <div className="about grid md:grid-cols-2 grid-cols-1 items-center md:gap-20 gap-10 md:pt20 pt-32" id="about">
                    <div className="box md:order-1 order-2">
                        <img src={AboutImage} alt="About Image" className='lg:w-[500px] w-[400px] md:m-0 mx-auto' />
                    </div>
                    <div className="box md:order-2 order-1">
                        <h1 className="lg:text-5xl/tight text-3xl font-medium mb-7 text-teal-400">Mengapa harus memilih <span className="font-blod text-black">Komar.</span></h1>
                        <p className="text-base/8 mb-7 text-justify">Kopi Komar merupakan brand kopi lokal yang tumbuh dari kuatnya budaya ngopi masyarakat Makassar, di mana warung kopi telah lama menjadi ruang interaksi sosial.
                            Hadir sebagai bagian dari perkembangan tren kopi modern, Kopi Komar mengusung konsep kopi takeaway yang menggabungkan cita rasa kopi Indonesia dengan pendekatan yang lebih praktis dan relevan bagi gaya hidup urban.
                            Sejak kemunculannya, brand ini berkembang pesat dengan membuka berbagai outlet dan menarik perhatian masyarakat melalui konsep yang sederhana, inklusif, serta dekat dengan keseharian. Dengan menghadirkan menu favorit
                            seperti kopi susu gula aren dan suasana yang ramah bagi semua kalangan, Kopi Komar tidak hanya menjadi tempat menikmati kopi, tetapi juga menjadi bagian dari dinamika sosial dan gaya hidup masyarakat Sulawesi.</p>
                    </div>
                </div>

                <div className="service pt-32" id="service">
                    <h1 className="text-center lg:text-5xl/tight text-3xl font-medium mb-2">Outlet</h1>
                    <p className="text-center">Kopi Komar sudah memiliki banyak titik outler di Makassar dan sekitarnya</p>
                    <div className="services-box pt-12 grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6">
                        <div className="box bg-teal-400 rounded-lg shadow p-4">
                            <i className="ri-number-1 text-3xl text-white"></i>
                            <h3 className="text-xl font-bold text-white mt-6 mb-2">Komar.-Pasar Senggol</h3>
                            <p className=" text-white text-base/loose">salah satu titik awal yang cukup dikenal</p>
                        </div>
                        <div className="box bg-teal-400 rounded-lg shadow p-4">
                            <i className="ri-number-2 text-3xl text-white"></i>
                            <h3 className="text-xl font-bold text-white mt-6 mb-2">Komar.-Cakalang</h3>
                            <p className=" text-white text-base/loose">termasuk outlet yang sempat viral saat grand opening</p>
                        </div>
                        <div className="box bg-teal-400 rounded-lg shadow p-4">
                            <i className="ri-number-3 text-3xl text-white"></i>
                            <h3 className="text-xl font-bold text-white mt-6 mb-2">Komar.-Hertasning</h3>
                            <p className=" text-white text-base/loose">area ramai, dekat kawasan komersial</p>
                        </div>
                    </div>
                </div>

                <div className="produk pt-32" id="produk">
                    <h1 className="text-center lg:text-5xl/tight text-3xl font-medium mb-2">Produk</h1>
                    <p className="text-center">Kopi Komar telah memberikan beberapa pilihan produk, Selain Kopi, komar juga menyediakan beberapa produk berupa minuman non-kopi.</p>
                    <div className="produk-box pt-12 grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6">
                        <div className="box box p-2 bg-white shadow">
                            <img src={produk1} alt="produk 1" className="w-full h-[320px]" />
                            <h3 className="text-xl font-bold mt-6 mb-2">Komar - KSI (Kopi Susu Indonesia)</h3>
                            <p className=" text-base/loose text-justify">Kopi Komar menghadirkan KSI sebagai pilihan klasik yang memadukan cita rasa kopi Indonesia dengan sentuhan modern. Dibuat dengan biji kopi pilihan dan susu segar, KSI menawarkan keseimbangan rasa yang pas, tidak terlalu pahit namun tetap kaya akan aroma kopi. Produk ini cocok dinikmati kapan saja, baik sebagai teman kerja, bersantai, maupun memulai hari.</p>
                        </div>
                        <div className="box p-2 bg-white shadow">
                            <img src={produk2} alt="produk 2" className="w-full h-[320px]" />
                            <h3 className="text-xl font-bold mt-6 mb-2">Komar - Kopi Pandan</h3>
                            <p className=" text-base/loose text-justify">Kopi Pandan Komar menawarkan pengalaman rasa yang unik dengan sentuhan aroma pandan yang khas. Perpaduan kopi pilihan dengan ekstrak pandan alami menciptakan minuman yang menyegarkan dan berbeda dari kopi pada umumnya. Aroma pandan yang lembut berpadu harmonis dengan kekayaan rasa kopi, menghasilkan minuman yang nikmat dinikmati dalam suasana santai maupun saat membutuhkan penyegar.</p>
                        </div>
                        <div className="box box p-2 bg-white shadow">
                            <img src={produk3} alt="produk 3" className="w-full h-[320px]" />
                            <h3 className="text-xl font-bold mt-6 mb-2">Komar - Kosuka (Kopi Susu Karamel)</h3>
                            <p className=" text-base/loose text-justify">Komar menghadirkan Kosuka sebagai pilihan yang memadukan cita rasa kopi Indonesia dengan sentuhan modern. Dibuat dengan biji kopi pilihan dan susu segar, Kosuka menawarkan keseimbangan rasa yang pas, tidak terlalu pahit namun tetap kaya akan aroma kopi. Produk ini cocok dinikmati kapan saja, baik sebagai teman kerja, bersantai, maupun memulai hari.</p>
                        </div>
                        <div className="box box p-2 bg-white shadow">
                            <img src={produk4} alt="produk 4" className="w-full h-[320px]" />
                            <h3 className="text-xl font-bold mt-6 mb-2">Komar - Coklat</h3>
                            <p className=" text-base/loose text-justify">Komar menghadirkan Coklat sebagai pilihan minuman non-kopi yang kaya dan lembut. Dibuat dengan bubuk coklat premium dan susu segar, minuman Coklat menawarkan keseimbangan rasa manis yang pas dan memanjakan lidah. Produk ini cocok dinikmati kapan saja, baik sebagai teman kerja, bersantai, maupun memulai hari.</p>
                        </div>
                        <div className="box box p-2 bg-white shadow">
                            <img src={produk5} alt="produk 5" className="w-full h-[320px]" />
                            <h3 className="text-xl font-bold mt-6 mb-2">Komar - Thai Tea</h3>
                            <p className=" text-base/loose text-justify">Komar menghadirkan Thai Tea sebagai pilihan minuman non-kopi yang menyegarkan khas Thailand. Dibuat dengan daun teh pilihan dan susu segar, Thai Tea menawarkan cita rasa autentik yang manis dan creamy. Produk ini cocok dinikmati kapan saja, baik sebagai teman kerja, bersantai, maupun memulai hari.</p>
                        </div>
                        <div className="box box p-2 bg-white shadow">
                            <img src={produk6} alt="produk 6" className="w-full h-[320px]" />
                            <h3 className="text-xl font-bold mt-6 mb-2">Komar - Menu Lain</h3>
                            <p className=" text-base/loose text-justify">Komar masih menghadirkan banyak menu selain menu menu sebelumnya dengan cita rasa yang khas dan nikmat.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default HomePage