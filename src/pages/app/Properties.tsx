import { useLoaderData } from "react-router-dom";
import type { Property } from "../../types/propertyTypes";
import { PropertyCard } from "../../components/property/PropertyCard";
import PropertyModal from "../../components/property/PropertyModal";
import { useState } from "react";
import AddNewButton from "../../components/ui/AddNewButton";

export default function Properties() {
  const properties = useLoaderData() as Property[];

  const [activeModal, setActiveModal] = useState<string | null>(null);
  const closeModal = () => setActiveModal(null);

  return (
    <>
      <h2 className="mb-4">Properties</h2>
      <div className="row g-4">
        {/* Add Property Card */}
        <div className="col-12 col-sm-6 col-lg-4 col-xl-3">
          <AddNewButton title="Add Property" onClick={() => setActiveModal("new-property")}/>
        </div>
        {properties.map((property) => (
          <div key={property.id} className="col-12 col-sm-6 col-lg-4 col-xl-3">
            <PropertyCard property={property} />
          </div>
        ))}
      </div>
      {activeModal === "new-property" && (
        <PropertyModal isOpen onClose={closeModal} />
      )}
    </>
  );
}
