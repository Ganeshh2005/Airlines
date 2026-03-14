import InfiniteGallery from "@/components/ui/3d-gallery-photography";

export default function DemoOne() {
    const sampleImages = [
        { src: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZHViYWl8ZW58MHx8MHx8fDA%3D', alt: 'Image 1' }, //dubai
        { src: 'https://images.unsplash.com/photo-1501466044931-62695aada8e9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YW1lcmljYXxlbnwwfHwwfHx8MA%3D%3D', alt: 'Image 2' },//usa
        { src: 'https://images.unsplash.com/photo-1499092346589-b9b6be3e94b2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YW1lcmljYXxlbnwwfHwwfHx8MA%3D%3D', alt: 'Image 3' }, //NY
        { src: 'https://plus.unsplash.com/premium_photo-1758367454070-731d3cc11774?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw0MXx8fGVufDB8fHx8fA%3D%3D', alt: 'Image 4' },//horse
        { src: 'https://images.unsplash.com/photo-1709967884183-7ffa9d168508?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dmlkaGFuYSUyMHNvdWRoYXxlbnwwfHwwfHx8MA%3D%3D', alt: 'Image 5' },//vidhana soudha
        { src: 'https://images.unsplash.com/photo-1530538095376-a4936b35b5f0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aXJlbGFuZHxlbnwwfHwwfHx8MA%3D%3D', alt: 'Image 6' },//ireland
        { src: 'https://images.unsplash.com/photo-1505576457712-b769c0c0a354?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGlyZWxhbmR8ZW58MHx8MHx8fDA%3D', alt: 'Image 7' },//pattharo ke raaste
        { src: 'https://images.unsplash.com/photo-1567157577867-05ccb1388e66?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bXVtYmFpfGVufDB8fDB8fHww', alt: 'Image 8' },
    ];

    return (
        <section className="relative w-full h-screen bg-black z-20 flex items-center justify-center overflow-hidden">

            {/* The 3D Canvas explicitly placed behind the text */}
            <div className="absolute inset-0 z-0">
                <InfiniteGallery
                    images={sampleImages}
                    speed={1.2}
                    zSpacing={3}
                    visibleCount={12}
                    falloff={{ near: 0.8, far: 14 }}
                    className="w-full h-full"
                />
            </div>

            {/* Centered Silver Text Overlay */}
            <h2
                className="absolute z-10 pointer-events-none mix-blend-difference text-center text-6xl md:text-[9rem] text-transparent bg-clip-text italic font-bold m-0 p-0 leading-none px-4"
                style={{
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    fontFamily: "'Playfair Display', serif",
                    backgroundImage: "linear-gradient(to right, #60a5fa 0%, #bae6fd 50%, #60a5fa 100%)",
                    filter: "drop-shadow(0px 4px 16px rgba(186,230,253,0.4))"
                }}
            >
                Destinations
            </h2>

        </section>
    );
}
