import Image from "next/image";
import { Key } from "react";
import AddressCard from "./common/AddressCard";

export default async function Home() {
  const openSeaKey = process.env.openSeaKey?.toString();
  if (!openSeaKey) {
    throw new Error("OpenSea API Key is not defined. Check your .env file.");
  }

  const fetchData = await fetch(
    `https://api.opensea.io/api/v2/collections
    `,
    {
      headers: {
        accept: "application/json",
        "x-api-key": openSeaKey,
      },
    }
  );
  const { collections } = await fetchData.json();

  const renderCollections = () => {
    return collections.map(
      (
        item: {
          image_url: string | Blob | undefined;
          name: string | undefined;
          description: string | undefined;
          contracts:
            | []
            | { address?: string | false | undefined; chain?: string }[]
            | undefined;
        },
        index: Key | null | undefined
      ) => {
        if (item.image_url === "") return;
        return (
          <div
            key={index}
            className="max-w-sm rounded-lg overflow-hidden shadow-lg border border-1  m-4"
            style={{ backgroundColor: "#171717", borderColor: "#d500f9" }}
          >
            <div
              className="relative w-full h-48 "
              style={{ backgroundColor: "#171717" }}
            >
              <Image
                className="w-full h-full object-cover"
                src={item.image_url?.toString() as string}
                alt={item.name ? item.name : "image"}
                width={50}
                height={50}
                priority
              />
            </div>
            <div className="p-4" style={{ backgroundColor: "#171717" }}>
              <h2 className="text-lg font-bold " style={{ color: "#d500f9" }}>
                {item.name}
              </h2>

              <AddressCard
                address={
                  item.contracts &&
                  item.contracts.length > 0 &&
                  item.contracts[0].address
                }
              />

              <h4 style={{ color: "#8e8e8e" }}>
                {" "}
                Chain:{" "}
                {item.contracts &&
                  item.contracts.length > 0 &&
                  item.contracts[0].chain}
              </h4>
            </div>
          </div>
        );
      }
    );
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-4">{renderCollections()}</div>
  );
}
