import PropertyGallery from "@/components/property/PropertyGallery";
import PropertyDetails from "@/components/property/PropertyDetails";
import PropertyMap from "@/components/property/PropertyMap";
import PropertyReviews from "@/components/property/PropertyReviews";
import BookingForm from "@/components/booking/BookingForm";

type PropertyPageProps = {
  params: { id: string };
};

export default function PropertyPage({ params }: PropertyPageProps) {
  const { id } = params;

  return (
    <main className="p-6 space-y-10">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Property #{id}</h1>

      <PropertyGallery
        images={[
          "https://source.unsplash.com/800x600/?house",
          "https://source.unsplash.com/800x600/?apartment",
          "https://source.unsplash.com/800x600/?villa",
        ]}
      />

      <PropertyDetails
        title="Beautiful Beach House"
        description="Enjoy a relaxing stay with ocean views, modern amenities, and easy access to the beach."
        amenities={["WiFi", "Air Conditioning", "Kitchen", "Free Parking"]}
      />

      <PropertyMap latitude={6.5244} longitude={3.3792} />

      <PropertyReviews />

      <BookingForm />
    </main>
  );
}
