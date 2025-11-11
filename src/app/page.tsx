import { Button } from '@/components/ui/button';
import Image from 'next/image';

export default function Home() {
  return (
  
    <div className="flex flex-col items-start relative bg-[#f7f7f7]">
      <section className="relative self-stretch w-full h-screen bg-[#b6b6b6] ">
      <header className="flex w-full w-full items-center justify-between px-5 py-0 absolute top-0 left-1/2 -translate-x-1/2 border-b [border-bottom-style:solid] border-[#0000001c]">
    <Button asChild className="h-auto bg-[#29261f] hover:bg-[#29261f]/90 px-[16.29px] py-[5px]">
      <a href="#" className="[font-family:'Cagliostro',Helvetica] font-normal text-white text-[14.3px] tracking-[-0.72px] leading-[normal]">
        CONTACT
      </a>
    </Button>
    <div className="inline-flex items-center justify-center gap-3.5 self-stretch">
      <p className="w-[167px] [font-family:'Cagliostro',Helvetica] font-normal text-[#0000007d] text-[14.3px] text-right tracking-[-0.72px] leading-[13px]">
        The way to make every pizel perfect with your ideas
      </p>
      <div className="w-px h-[63.69px] bg-current opacity-10"></div>
      <Image
        width={77}
        height={76}
        className="w-[77.01px] h-[76.2px]"
        alt="Logo"
        src="/img-e0349-1.png"
      />
    </div>
    <Button variant="ghost" size="icon" className="w-9 h-auto p-0">
      <Image src="/hamburger.svg" alt="Menu" width={60} height={60} className="w-8 h-8 scale-[2]" />
    </Button>
      </header>


      <div className='grid grid-cols-2 pt-[7rem]'>
      <div className=''>
  <Image
          width={688}
          height={746}
          className="  w-[688px] h-[746px]"
          alt="Designer portrait"
          src="/group-1.png"
        />
  </div>
       
       <div className='flex flex-col gap-[8rem]'>
       <h1 className="  [font-family:'Cactus_Classical_Serif',Helvetica] font-normal text-[#f7f7f7] text-[90px] tracking-[-4.50px] leading-[103px] max-w-[20%]">
          UI/UX DESIGNER
        </h1>
       <div className="flex flex-col w-full items-start  gap-7  max-w-[80%]">
          <h2 className="self-stretch [font-family:'Cactus_Classical_Serif',Helvetica] font-normal text-[#3f3b35] text-[38px] tracking-[-1.90px] leading-[47px]">
            Doing right by those who trust us isn't a strategy — it's the only
            way we know how to work.
          </h2>
          <div className="inline-flex items-center gap-[17px]">
            <Button asChild className="w-[158px] h-[50px] bg-[#29261f] hover:bg-[#29261f]/90 px-[28.05px] py-[8.61px]">
              <a href="#" className="[font-family:'Cagliostro',Helvetica] font-normal text-white text-[15px] tracking-[-0.75px] leading-[normal]">
                VIEW WORKS
              </a>
            </Button>
            <Button asChild variant="outline" className="w-[158px] h-[50px] border-[#29261f] bg-transparent hover:bg-[#29261f]/10 px-[28.05px] py-[8.61px]">
              <a href="#" className="[font-family:'Cagliostro',Helvetica] font-normal text-[#29261f] text-[15px] tracking-[-0.75px] leading-[normal]">
                CONTACT
              </a>
            </Button>
          </div>
        </div>
      
       
       </div>
      </div>
 
       
      </section>


       {/**looping section */}
      <section className="flex flex-col h-[136px] items-center justify-center gap-2.5 px-[125px] py-[25px] self-stretch w-full bg-[#f7f7f7] overflow-hidden">
        <div className="inline-flex items-center justify-center gap-[53px] animate-marquee">
          <div className="inline-flex items-center gap-2.5 flex-shrink-0">
            <Image width={31} height={29} alt="Decorative icon" src="/-.svg" />
            <span className="[font-family:'Cactus_Classical_Serif',Helvetica] font-normal text-[#b6b6b6] text-[25px] text-center tracking-[-1.25px] leading-[62px] whitespace-nowrap">
              UI/UX DESIGN
            </span>
          </div>
          <div className="inline-flex items-center gap-2.5 flex-shrink-0">
            <Image width={31} height={29} alt="Decorative icon" src="/-.svg" />
            <span className="[font-family:'Cactus_Classical_Serif',Helvetica] font-normal text-[#b6b6b6] text-[25px] text-center tracking-[-1.25px] leading-[62px] whitespace-nowrap">
              WEB DESIGN
            </span>
          </div>
          <div className="inline-flex items-center gap-2.5 flex-shrink-0">
            <Image width={31} height={29} alt="Decorative icon" src="/-.svg" />
            <span className="[font-family:'Cactus_Classical_Serif',Helvetica] font-normal text-[#b6b6b6] text-[25px] text-center tracking-[-1.25px] leading-[62px] whitespace-nowrap">
              GRAPHIC DESIGN
            </span>
          </div>
          <div className="inline-flex items-center gap-2.5 flex-shrink-0">
            <Image width={31} height={29} alt="Decorative icon" src="/-.svg" />
            <span className="[font-family:'Cactus_Classical_Serif',Helvetica] font-normal text-[#b6b6b6] text-[25px] text-center tracking-[-1.25px] leading-[62px] whitespace-nowrap">
              UI/UX DESIGN
            </span>
          </div>
           <div className="inline-flex items-center gap-2.5 flex-shrink-0">
            <Image width={31} height={29} alt="Decorative icon" src="/-.svg" />
            <span className="[font-family:'Cactus_Classical_Serif',Helvetica] font-normal text-[#b6b6b6] text-[25px] text-center tracking-[-1.25px] leading-[62px] whitespace-nowrap">
              WEB DESIGN
            </span>
          </div>
          <div className="inline-flex items-center gap-2.5 flex-shrink-0">
            <Image width={31} height={29} alt="Decorative icon" src="/-.svg" />
            <span className="[font-family:'Cactus_Classical_Serif',Helvetica] font-normal text-[#b6b6b6] text-[25px] text-center tracking-[-1.25px] leading-[62px] whitespace-nowrap">
              GRAPHIC DESIGN
            </span>
          </div>
          <div className="inline-flex items-center gap-2.5 flex-shrink-0">
            <Image width={31} height={29} alt="Decorative icon" src="/-.svg" />
            <span className="[font-family:'Cactus_Classical_Serif',Helvetica] font-normal text-[#b6b6b6] text-[25px] text-center tracking-[-1.25px] leading-[62px] whitespace-nowrap">
              GRAPHIC DESIGN
            </span>
          </div>
          <div className="inline-flex items-center gap-2.5 flex-shrink-0">
            <Image width={31} height={29} alt="Decorative icon" src="/-.svg" />
            <span className="[font-family:'Cactus_Classical_Serif',Helvetica] font-normal text-[#b6b6b6] text-[25px] text-center tracking-[-1.25px] leading-[62px] whitespace-nowrap">
              GRAPHIC DESIGN
            </span>
          </div>
          <div className="inline-flex items-center gap-2.5 flex-shrink-0">
            <Image width={31} height={29} alt="Decorative icon" src="/-.svg" />
            <span className="[font-family:'Cactus_Classical_Serif',Helvetica] font-normal text-[#b6b6b6] text-[25px] text-center tracking-[-1.25px] leading-[62px] whitespace-nowrap">
              GRAPHIC DESIGN
            </span>
          </div>
          <div className="inline-flex items-center gap-2.5 flex-shrink-0">
            <Image width={31} height={29} alt="Decorative icon" src="/-.svg" />
            <span className="[font-family:'Cactus_Classical_Serif',Helvetica] font-normal text-[#b6b6b6] text-[25px] text-center tracking-[-1.25px] leading-[62px] whitespace-nowrap">
              GRAPHIC DESIGN
            </span>
          </div>
          <div className="inline-flex items-center gap-2.5 flex-shrink-0">
            <Image width={31} height={29} alt="Decorative icon" src="/-.svg" />
            <span className="[font-family:'Cactus_Classical_Serif',Helvetica] font-normal text-[#b6b6b6] text-[25px] text-center tracking-[-1.25px] leading-[62px] whitespace-nowrap">
              GRAPHIC DESIGN
            </span>
          </div>
          <div className="inline-flex items-center gap-2.5 flex-shrink-0">
            <Image width={31} height={29} alt="Decorative icon" src="/-.svg" />
            <span className="[font-family:'Cactus_Classical_Serif',Helvetica] font-normal text-[#b6b6b6] text-[25px] text-center tracking-[-1.25px] leading-[62px] whitespace-nowrap">
              GRAPHIC DESIGN
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
