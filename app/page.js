'use client';

import Image from "next/image";
import {
  HeaderVariant,
  FooterVariant,
  ButtonVariant,
  CardVariant
} from 'styled-cahyo';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* HEADER */}
      <HeaderVariant
        variant="v2"
        title="Aa Pukis Mini"
        logoUrl="https://cdn-icons-png.flaticon.com/512/869/869636.png"
      />

      {/* HERO SECTION */}
      <section className="flex flex-col items-center justify-center text-center py-24 px-6 gap-6">
        <h1 className="text-4xl md:text-6xl font-bold max-w-2xl text-gray-900 leading-tight">
          Aa Pukis Mini - Asli Cah Gombong
        </h1>
        <p className="text-lg text-gray-600 max-w-xl">
          Nikmati kehangatan pukis lembut dengan aneka rasa pilihan.
          Kami juga menerima pesanan.
        </p>
        <div className="flex gap-4 mt-4">
          <ButtonVariant variant="v1" onClick={() => alert("Silakan hubungi kami via WhatsApp untuk pemesanan!")}>Pesan Sekarang</ButtonVariant>
          <ButtonVariant variant="v2" onClick={() => document.getElementById('menu').scrollIntoView({ behavior: 'smooth' })}>Lihat Menu</ButtonVariant>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section id="menu" className="py-16 px-6 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Aneka Rasa</h2>
            <p className="text-gray-500">Pilihan rasa favorit pelanggan</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 justify-items-center">
          <CardVariant
            variant="v2"
            title="Pukis Keju"
            desc="Gurihnya keju parut melimpah di atas pukis hangat yang lembut."
            img="https://i.ibb.co.com/RpFTTJWZ/pukis-keju.jpg" alt="pukis keju" border="0"
            badgeText="Favorit"
          />
          <CardVariant
            variant="v2"
            title="Pukis Coklat"
            desc="Lumer di mulut dengan topping meises coklat pilihan."
            img="https://i.ibb.co.com/cKPCxw40/pukis-coklat.jpg" alt="pukis coklat" border="0"
            badgeText="Manis"
          />
          <CardVariant
            variant="v2"
            title="Pukis Kacang"
            desc="Sensasi renyah kacang sangrai yang nikmat dan gurih."
            img="https://i.ibb.co.com/B2cFqmTx/pukis-kacang.jpg" alt="pukis kacang" border="0"
            badgeText="Klasik"
          />
          <CardVariant
            variant="v2"
            title="Pukis Pandan"
            desc="Aroma pandan asli yang wangi menggugah selera."
            img="https://i.ibb.co.com/TBcSFPbp/pukis-pandan.jpg" alt="pukis pandan" border="0"
            badgeText="Wangi"
          />
        </div>
      </section>



      {/* FOOTER */}
      <FooterVariant
        variant="v2"
        brandName="Aa Pukis Mini"
        tagline="Asli Cah Gombong"
        contactText="08xxxxxxxxxx"
      />
    </main>
  );
}
