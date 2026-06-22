import Counter from "@/components/Counter";
import ServerComponent from "@/components/ServerComponent";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <h1>Hello Next.js im in /</h1>
      <div className="w-[300px] h-[400px] relative">
        <Image
          src="https://hatrabbits.com/wp-content/uploads/2017/01/random.jpg"
          alt="This is a test image"
          width={300}
          height={400}
          style={{objectFit : "cover"}}
        />
      </div>

      <Counter>
        <ServerComponent />
      </Counter>
      <br />
    </div>
  );
}
