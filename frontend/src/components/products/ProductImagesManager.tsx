import {
  type ChangeEvent,
  type FormEvent,
  useEffect,
  useState,
} from "react";

import {
  deleteProductImage,
  getProductImages,
  setPrimaryImage,
  uploadProductImages,
} from "@/services/productService";

import type { ProductImage } from "@/types/product";

interface ProductImagesManagerProps {
  productId: number;
}

const API_STORAGE_URL =
  import.meta.env.VITE_STORAGE_URL ??
  "http://127.0.0.1:8000/storage";

const ProductImagesManager = ({
  productId,
}: ProductImagesManagerProps) => {
  const [images, setImages] = useState<ProductImage[]>([]);

  const [selectedImages, setSelectedImages] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [primaryImageIndex, setPrimaryImageIndex] = useState(0);

  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);

  const [settingPrimaryImageId, setSettingPrimaryImageId] =
    useState<number | null>(null);

  const [deletingImageId, setDeletingImageId] =
    useState<number | null>(null);

  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] =
    useState<string | null>(null);

  const loadImages = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await getProductImages(productId);

      setImages(response);
    } catch (requestError) {
      console.error(requestError);

      setError("No fue posible cargar las imágenes.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void loadImages();
  }, [productId]);

  const getImageUrl = (image: ProductImage): string => {
    const cleanPath = image.path.replace(/^\/+/, "");

    return `${API_STORAGE_URL}/${cleanPath}`;
  };

  const handleImagesChange = (
    event: ChangeEvent<HTMLInputElement>,
  ) => {
    const files = Array.from(event.target.files ?? []);

    if (files.length === 0) {
      return;
    }

    const availableSpaces = 8 - selectedImages.length;

    const acceptedFiles = files.slice(0, availableSpaces);

    const previews = acceptedFiles.map((file) =>
      URL.createObjectURL(file),
    );

    setSelectedImages((currentImages) => [
      ...currentImages,
      ...acceptedFiles,
    ]);

    setImagePreviews((currentPreviews) => [
      ...currentPreviews,
      ...previews,
    ]);

    setError(null);
    setSuccessMessage(null);

    event.target.value = "";
  };

  const removeSelectedImage = (index: number) => {
    URL.revokeObjectURL(imagePreviews[index]);

    setSelectedImages((currentImages) =>
      currentImages.filter(
        (_, imageIndex) => imageIndex !== index,
      ),
    );

    setImagePreviews((currentPreviews) =>
      currentPreviews.filter(
        (_, previewIndex) => previewIndex !== index,
      ),
    );

    setPrimaryImageIndex((currentIndex) => {
      if (index === currentIndex) {
        return 0;
      }

      if (index < currentIndex) {
        return currentIndex - 1;
      }

      return currentIndex;
    });
  };

  const clearSelectedImages = () => {
    imagePreviews.forEach((preview) => {
      URL.revokeObjectURL(preview);
    });

    setSelectedImages([]);
    setImagePreviews([]);
    setPrimaryImageIndex(0);
  };

  const handleUpload = async (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    if (selectedImages.length === 0) {
      setError("Selecciona al menos una imagen.");
      return;
    }

    const formData = new FormData();

    selectedImages.forEach((image) => {
      formData.append("images[]", image, image.name);
    });

    formData.append(
      "primary_image_index",
      String(primaryImageIndex),
    );

    try {
      setIsUploading(true);
      setError(null);
      setSuccessMessage(null);

      const response = await uploadProductImages(
        productId,
        formData,
      );

      setSuccessMessage(response.message);

      clearSelectedImages();

      await loadImages();
    } catch (requestError) {
      console.error(requestError);

      setError("No fue posible subir las imágenes.");
    } finally {
      setIsUploading(false);
    }
  };

  const handleSetPrimary = async (image: ProductImage) => {
    if (image.is_primary) {
      return;
    }

    try {
      setSettingPrimaryImageId(image.id);
      setError(null);
      setSuccessMessage(null);

      const message = await setPrimaryImage(image.id);

      setSuccessMessage(message);

      await loadImages();
    } catch (requestError) {
      console.error(requestError);

      setError(
        "No fue posible establecer la imagen principal.",
      );
    } finally {
      setSettingPrimaryImageId(null);
    }
  };

  const handleDelete = async (image: ProductImage) => {
    const confirmed = window.confirm(
      "¿Estás seguro de eliminar esta imagen?",
    );

    if (!confirmed) {
      return;
    }

    try {
      setDeletingImageId(image.id);
      setError(null);
      setSuccessMessage(null);

      const message = await deleteProductImage(image.id);

      setSuccessMessage(message);

      await loadImages();
    } catch (requestError) {
      console.error(requestError);

      setError("No fue posible eliminar la imagen.");
    } finally {
      setDeletingImageId(null);
    }
  };

  return (
    <section className="rounded-lg bg-white p-6 shadow-sm">
      <div className="border-b border-slate-200 pb-4">
        <h2 className="text-xl font-semibold text-slate-950">
          Imágenes
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Agrega, elimina y selecciona la imagen principal del
          producto.
        </p>
      </div>

      {successMessage && (
        <div className="mt-5 flex items-center justify-between rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          <span>{successMessage}</span>

          <button
            type="button"
            onClick={() => setSuccessMessage(null)}
            className="font-semibold text-emerald-800 hover:text-emerald-950"
            aria-label="Cerrar mensaje"
          >
            ×
          </button>
        </div>
      )}

      {error && (
        <div className="mt-5 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <form
        onSubmit={handleUpload}
        encType="multipart/form-data"
        className="mt-6 rounded-lg border border-slate-200 p-5"
      >
        <div>
          <h3 className="font-semibold text-slate-950">
            Agregar imágenes
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            Puedes seleccionar hasta 8 imágenes por operación.
          </p>
        </div>

        <div className="mt-5">
          <label
            htmlFor="new-product-images"
            className="block text-sm font-medium text-slate-700"
          >
            Seleccionar imágenes
          </label>

          <input
            id="new-product-images"
            type="file"
            multiple
            accept="image/jpeg,image/png,image/webp"
            disabled={selectedImages.length >= 8}
            onChange={handleImagesChange}
            className="mt-2 block w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
          />

          <p className="mt-2 text-xs text-slate-500">
            Puedes seleccionar {8 - selectedImages.length} imágenes
            más.
          </p>
        </div>

        {imagePreviews.length > 0 && (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
            {imagePreviews.map((preview, index) => (
              <article
                key={preview}
                className="overflow-hidden rounded-lg border border-slate-200"
              >
                <div className="aspect-square overflow-hidden bg-slate-100">
                  <img
                    src={preview}
                    alt={`Nueva imagen ${index + 1}`}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="space-y-3 p-4">
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="new-primary-image"
                      checked={primaryImageIndex === index}
                      onChange={() =>
                        setPrimaryImageIndex(index)
                      }
                    />

                    <span className="text-sm font-medium text-slate-700">
                      Usar como principal
                    </span>
                  </label>

                  <button
                    type="button"
                    onClick={() => removeSelectedImage(index)}
                    className="text-sm font-medium text-red-600 hover:text-red-700"
                  >
                    Quitar selección
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="mt-5 flex justify-end">
          <button
            type="submit"
            disabled={
              isUploading || selectedImages.length === 0
            }
            className="rounded-md bg-slate-950 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isUploading
              ? "Subiendo imágenes..."
              : "Subir imágenes"}
          </button>
        </div>
      </form>

      <div className="mt-8 border-t border-slate-200 pt-6">
        <h3 className="font-semibold text-slate-950">
          Imágenes registradas
        </h3>

        {isLoading ? (
          <p className="py-10 text-center text-slate-500">
            Cargando imágenes...
          </p>
        ) : images.length === 0 ? (
          <p className="py-10 text-center text-slate-500">
            Este producto todavía no tiene imágenes.
          </p>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
            {images.map((image) => {
              const imageUrl = getImageUrl(image);

              return (
                <article
                  key={image.id}
                  className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm"
                >
                  <div className="aspect-square overflow-hidden bg-slate-100">
                    <img
                      src={imageUrl}
                      alt={
                        image.alt_text ??
                        `Imagen del producto ${productId}`
                      }
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="space-y-4 p-4">
                    {image.is_primary ? (
                      <span className="inline-flex rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                        Principal
                      </span>
                    ) : (
                      <span className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                        Secundaria
                      </span>
                    )}

                    <div className="flex flex-col gap-2">
                      {!image.is_primary && (
                        <button
                          type="button"
                          disabled={
                            settingPrimaryImageId === image.id
                          }
                          onClick={() =>
                            void handleSetPrimary(image)
                          }
                          className="rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {settingPrimaryImageId === image.id
                            ? "Actualizando..."
                            : "Hacer principal"}
                        </button>
                      )}

                      <button
                        type="button"
                        disabled={deletingImageId === image.id}
                        onClick={() => void handleDelete(image)}
                        className="rounded-md border border-red-200 px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {deletingImageId === image.id
                          ? "Eliminando..."
                          : "Eliminar imagen"}
                      </button>
                    </div>

                    <p className="break-all text-xs text-slate-400">
                      {image.path}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductImagesManager;