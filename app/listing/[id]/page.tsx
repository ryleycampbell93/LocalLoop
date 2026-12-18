"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

type Listing = {
  id: string;
  type?: "need" | "offer";
  title: string;
  person: string;
  town: string;
  distance: number;
  category: string;
  offers: string;
  wants: string;
  route?: string;
  from?: string;
  to?: string;
  photos?: string[];
  demo?: boolean;
};

const demoListings: Listing[] = [
  {
    "id": "firewood-cooma",
    "type": "offer",
    "title": "Seasoned firewood – ute load",
    "person": "Example member",
    "town": "Cooma",
    "distance": 0,
    "category": "Home & Garden",
    "offers": "A ute load of split seasoned hardwood, pickup by arrangement.",
    "wants": "Mower service or help repairing a garden gate.",
    "demo": true,
    "photos": [
      "/firewood-delivery.png.jpg"
    ]
  },
  {
    "id": "eggs-bombala",
    "type": "offer",
    "title": "Fresh backyard eggs",
    "person": "Example member",
    "town": "Bombala",
    "distance": 0,
    "category": "Food & Produce",
    "offers": "Two dozen fresh eggs from backyard hens.",
    "wants": "Seasonal vegetables or homemade jam.",
    "demo": true
  },
  {
    "id": "fencing-bombala",
    "type": "need",
    "title": "Help repair a paddock fence",
    "person": "Example member",
    "town": "Bombala",
    "distance": 0,
    "category": "Trades & Farm",
    "offers": "Can swap two hours of farm cleanup or a load of firewood.",
    "wants": "Two hours of help repairing an existing fence.",
    "demo": true
  },
  {
    "id": "fishing-eden",
    "type": "offer",
    "title": "Spare fishing tackle bundle",
    "person": "Example member",
    "town": "Eden",
    "distance": 0,
    "category": "Sport & Outdoors",
    "offers": "A selection of spare soft plastics, jigheads and lures.",
    "wants": "Camping gear or a spare tackle box.",
    "demo": true
  },
  {
    "id": "mower-delegate",
    "type": "offer",
    "title": "Lawn mower service",
    "person": "Example member",
    "town": "Delegate",
    "distance": 0,
    "category": "Mechanical",
    "offers": "Basic mower servicing; parts supplied by owner.",
    "wants": "Fresh produce or garden help.",
    "demo": true
  },
  {
    "id": "click-and-collect-coast",
    "type": "offer",
    "title": "Coast to Cooma pickup",
    "person": "Example member",
    "town": "Cooma",
    "distance": 0,
    "category": "Pickups & Errands",
    "offers": "Room for a small prepaid order on a planned trip from Merimbula.",
    "wants": "Fresh eggs or a useful local favour.",
    "demo": true,
    "photos": [
      "/0051362F-9E69-4362-AF78-586CC1593CF6.png"
    ]
  }
];

export default function ListingPage() {
  const params = useParams();
  const id = String(params?.id || "");

  const [listing, setListing] = useState<Listing | null | undefined>(
    undefined
  );
  const [photoIndex, setPhotoIndex] = useState(0);

  useEffect(() => {
    try {
      const stored = JSON.parse(
        localStorage.getItem("localloop-listings") || "[]"
      );

      const saved = Array.isArray(stored) ? stored : [];

      const found = [...saved, ...demoListings].find(
        (item: Listing) => String(item.id) === id
      );

      setListing(found || null);
    } catch {
      const found = demoListings.find(
        (item) => String(item.id) === id
      );

      setListing(found || null);
    }
  }, [id]);

  if (listing === undefined) {
    return (
      <main
        style={{
          minHeight: "70vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <p style={{ color: "#6d726d" }}>Loading...</p>
      </main>
    );
  }

  if (!listing) {
    return (
      <main
        className="container"
        style={{ padding: "3rem 0 5rem" }}
      >
        <div
          style={{
            background: "#fff",
            border: "1px solid #dedbd3",
            borderRadius: 24,
            padding: "2rem",
          }}
        >
          <h1
            style={{
              fontSize: "clamp(2rem, 8vw, 3.6rem)",
              marginBottom: "1.2rem",
            }}
          >
            Listing not found
          </h1>

          <Link
            href="/browse"
            style={{
              display: "inline-block",
              background: "#17243A",
              color: "#fff",
              padding: "1rem 1.4rem",
              borderRadius: 14,
              textDecoration: "none",
              fontWeight: 800,
            }}
          >
            Back to browse
          </Link>
        </div>
      </main>
    );
  }

  const photos =
    listing.photos && listing.photos.length
      ? listing.photos
      : [];

  const description =
    listing.type === "need"
      ? listing.wants || listing.offers
      : listing.offers || listing.wants;

  const lookingFor =
    listing.type === "need"
      ? listing.offers
      : listing.wants;

  const offerHref = `/propose?listing=${encodeURIComponent(
    listing.id
  )}&title=${encodeURIComponent(listing.title)}`;

  const messageHref = `/messages?listing=${encodeURIComponent(
    listing.id
  )}&title=${encodeURIComponent(listing.title)}`;

  return (
    <main
      style={{
        background: "#F4F5F7",
        minHeight: "100vh",
        paddingBottom: "5rem",
      }}
    >
      <div
        style={{
          maxWidth: 760,
          margin: "0 auto",
          background: "#fff",
          minHeight: "100vh",
        }}
      >
        <div
          style={{
            padding: "14px 18px",
            borderBottom: "1px solid #eceae4",
          }}
        >
          <Link
            href="/browse"
            style={{
              color: "#1e312a",
              textDecoration: "none",
              fontWeight: 700,
              fontSize: 16,
            }}
          >
            ← Back
          </Link>
        </div>

        {photos.length > 0 ? (
          <div>
            <div
              style={{
                width: "100%",
                aspectRatio: "1 / 1",
                background: "#eee",
              }}
            >
              <img
                src={photos[photoIndex]}
                alt={listing.title}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                }}
              />
            </div>

            {photos.length > 1 && (
              <div
                style={{
                  display: "flex",
                  gap: 8,
                  overflowX: "auto",
                  padding: "10px 14px",
                  borderBottom: "1px solid #eee",
                }}
              >
                {photos.map((photo, index) => (
                  <button
                    key={`${photo}-${index}`}
                    onClick={() => setPhotoIndex(index)}
                    style={{
                      width: 64,
                      height: 64,
                      flex: "0 0 auto",
                      padding: 0,
                      overflow: "hidden",
                      borderRadius: 10,
                      border:
                        index === photoIndex
                          ? "2px solid #17243A"
                          : "1px solid #ddd",
                      background: "#eee",
                    }}
                  >
                    <img
                      src={photo}
                      alt=""
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div
            style={{
              aspectRatio: "4 / 3",
              background: "#DDE8B5",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 64,
            }}
          >
            {({ 'Food & Produce':'🥚', 'Mechanical':'🔧', 'Trades & Farm':'🛠️', 'Sport & Outdoors':'🎣', 'Home & Garden':'🪵', 'Pickups & Errands':'🛻' } as Record<string,string>)[listing.category] || '⇄'}
          </div>
        )}

        <div style={{ padding: "20px" }}>{listing.demo && <p style={{background:"#F8DFC0",padding:12,borderRadius:12}}>Demo listing — fictional example, not a real offer.</p>}
          <div
            style={{
              display: "flex",
              gap: 8,
              alignItems: "center",
              flexWrap: "wrap",
              marginBottom: 12,
            }}
          >
            <span
              style={{
                background: "#C5E6F4",
                color: "#17243A",
                borderRadius: 999,
                padding: "7px 11px",
                fontSize: 13,
                fontWeight: 800,
              }}
            >
              {listing.category}
            </span>

            <span
              style={{
                color: "#747872",
                fontSize: 14,
              }}
            >
              📍 {listing.town}
            </span>
          </div>

          <h1
            style={{
              margin: 0,
              fontSize: "clamp(2rem, 8vw, 3.3rem)",
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
            }}
          >
            {listing.title}
          </h1>

          <p
            style={{
              color: "#6e726d",
              margin: "10px 0 24px",
              fontSize: 16,
            }}
          >
            Listed by <strong>{listing.person}</strong>
          </p>

          {(listing.from || listing.to || listing.route) && (
            <div
              style={{
                background: "#f5f7f5",
                borderRadius: 14,
                padding: 14,
                marginBottom: 22,
              }}
            >
              <div
                style={{
                  fontSize: 12,
                  color: "#657068",
                  fontWeight: 800,
                  textTransform: "uppercase",
                  marginBottom: 4,
                }}
              >
                Route
              </div>

              <div style={{ fontWeight: 700 }}>
                {listing.from && listing.to
                  ? `${listing.from} → ${listing.to}`
                  : listing.route}
              </div>
            </div>
          )}

          <div style={{ marginBottom: 28 }}>
            <h2
              style={{
                fontSize: 20,
                margin: "0 0 8px",
              }}
            >
              About this listing
            </h2>

            <p
              style={{
                margin: 0,
                color: "#454944",
                fontSize: 17,
                lineHeight: 1.55,
              }}
            >
              {description}
            </p>
          </div>

          {lookingFor && (
            <div
              style={{
                borderTop: "1px solid #eceae4",
                paddingTop: 22,
                marginBottom: 28,
              }}
            >
              <h2
                style={{
                  fontSize: 20,
                  margin: "0 0 8px",
                }}
              >
                Open to
              </h2>

              <p
                style={{
                  margin: 0,
                  color: "#454944",
                  lineHeight: 1.55,
                  fontSize: 17,
                }}
              >
                {lookingFor}
              </p>
            </div>
          )}

          <div
            style={{
              borderTop: "1px solid #eceae4",
              paddingTop: 22,
            }}
          >
            <div
              style={{
                fontSize: 13,
                color: "#777",
                marginBottom: 4,
              }}
            >
              Member
            </div>

            <div
              style={{
                fontSize: 18,
                fontWeight: 800,
                marginBottom: 22,
              }}
            >
              {listing.person}
            </div>

            {!listing.demo && <><Link
              href={offerHref}
              style={{
                display: "block",
                width: "100%",
                boxSizing: "border-box",
                textAlign: "center",
                background: "#17243A",
                color: "#fff",
                textDecoration: "none",
                borderRadius: 14,
                padding: "16px",
                fontSize: 17,
                fontWeight: 800,
                marginBottom: 10,
              }}
            >
              Make an offer
            </Link>

            <Link
              href={messageHref}
              style={{
                display: "block",
                width: "100%",
                boxSizing: "border-box",
                textAlign: "center",
                background: "#f1eee6",
                color: "#17243A",
                textDecoration: "none",
                borderRadius: 14,
                padding: "16px",
                fontSize: 17,
                fontWeight: 800,
              }}
            >
              Message
            </Link>

            <p
              style={{
                textAlign: "center",
                color: "#858982",
                fontSize: 13,
                lineHeight: 1.4,
                margin: "14px 10px 0",
              }}
            >
              Discuss the details privately and agree on what works for both of you.
            </p></>}
          </div>
        </div>
      </div>
    </main>
  );
}
