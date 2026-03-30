import Image from "next/image";

export default function Home() {
  return (
    <>
      <div className="flex flex-col justify-center items-center p-4 h-[40vh]">
        <div className="flex gap-4">
        <h1 className="font-bold text-5xl py-4">Get Me A chai</h1>
        <img className="invertImg rounded-full" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZHzwTD8Pu4k1rTNyp10BvQG9-lm03br37U44NzMgW0A-IesNl" width={60}  alt="" />
        </div>
        <p>
          A crowdfunding platform for creators. Get funded by your fans and followers.
        </p>
        <div className="flex gap-6 py-4">
          <button className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2">Start Here</button>
          <button className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2">
            Read More
          </button>
        </div>
      </div>
      <div className="bg-white h-1 opacity-10"> </div>
      <div className="container mx-auto pb-32 pt-14 px-10">
        <h1 className="text-center font-bold text-3xl py-3">Your Fans Can Buy You A Chai</h1>
        <div className="flex justify-around p-2">
          <div className="flex flex-col justify-center items-center text-center gap-3">
            <img className="rounded-full" src="https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcTCoV5158YwdaXA5XDgQP16aVwxOwTxs50gXtadMikVQ5iruAI2" width={70} alt="" />
            <p>Fans wants to help</p>
            <p>Your fans are available for you to help you</p>
          </div>
          <div className="flex flex-col justify-center items-center text-center gap-3">
            <img className="rounded-full" src="https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcSIsmRixoeomo5wX3KTtW5IiEszgpn0Do6ni-KcLG7au-RxELzR" width={70} alt="" />
            <p>Fans wants to help</p>
            <p>Your fans are available for you to help you</p>
          </div>
          <div className="flex flex-col justify-center items-center text-center gap-3">
            <img className="rounded-full" src="https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcSQYZHq66X_t7MX-ZDPlxsb_41ZmU1LYzfex3H6te-vKoI58LZo" width={70} alt="" />
            <p>Fans wants to help</p>
            <p>Your fans are available for you to help you</p>
          </div>
        </div>
      </div>
      <div className="bg-white h-1 opacity-10"> </div>
      <div className="container mx-auto pb-32 pt-14 ">
        <h1 className="text-center font-bold text-3xl mb-14">Learn More About Us</h1>
        <div className="flex justify-center items-center">
          <iframe width="350" height="200" src="https://www.youtube.com/embed/tHd1pP1w0wc?si=i-_4EB6oT6F6GAKe" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        </div>
      </div>
    </>
  );
}
