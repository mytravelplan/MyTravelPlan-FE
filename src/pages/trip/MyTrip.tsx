import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { tripApi } from "@/api/trip/tripApi";
import type { CreateTripRequestDto, TripListDto } from "@/types/trip";

const emptyForm = (): CreateTripRequestDto => ({
  title: "",
  startDate: "",
  endDate: "",
});

const formatDateRange = (start: string, end: string) =>
  start && end ? `${start} — ${end}` : "";

const inputClass =
  "w-full rounded-md border border-input bg-background px-3 py-2 text-sm";

type TripFormModalProps = {
  open: boolean;
  mode: "create" | "edit";
  trip: TripListDto | null;
  onClose: () => void;
  onSuccess: () => void;
};

const TripFormModal = ({
  open,
  mode,
  trip,
  onClose,
  onSuccess,
}: TripFormModalProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [form, setForm] = useState(emptyForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      setForm(
        mode === "edit" && trip
          ? {
              title: trip.title,
              startDate: trip.startDate,
              endDate: trip.endDate,
            }
          : emptyForm(),
      );
      setErrorMessage(null);
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open, mode, trip]);

  const handleClose = () => {
    if (!isSubmitting) onClose();
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);

    if (form.endDate < form.startDate) {
      setErrorMessage("종료일은 시작일 이후여야 합니다.");
      return;
    }

    setIsSubmitting(true);
    try {
      if (mode === "create") {
        await tripApi.createTrip(form);
      } else if (trip) {
        await tripApi.updateTrip(trip.id, form);
      }
      onSuccess();
      onClose();
    } catch (error) {
      if (axios.isAxiosError(error)) {
        setErrorMessage(error.response?.data?.message);
      } else {
        setErrorMessage(
          mode === "create"
            ? "여행 생성에 실패했습니다."
            : "여행 수정에 실패했습니다.",
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const dialog = (
    <dialog
      ref={dialogRef}
      onClose={handleClose}
      onCancel={handleClose}
      className="fixed top-1/2 left-1/2 z-50 m-0 w-[min(100%-2rem,28rem)] max-h-[90vh] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-lg border bg-background p-0 shadow-lg backdrop:bg-black/40"
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 p-6">
        <header>
          <h2 className="text-lg font-semibold">
            {mode === "create" ? "여행 만들기" : "여행 수정"}
          </h2>
        </header>

        <div>
          <label
            htmlFor="trip-title"
            className="mb-1 block text-sm font-medium"
          >
            제목
          </label>
          <input
            id="trip-title"
            type="text"
            value={form.title}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, title: e.target.value }))
            }
            required
            disabled={isSubmitting}
            className={inputClass}
          />
        </div>

        <div>
          <label
            htmlFor="trip-start"
            className="mb-1 block text-sm font-medium"
          >
            시작일
          </label>
          <input
            id="trip-start"
            type="date"
            value={form.startDate}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, startDate: e.target.value }))
            }
            required
            disabled={isSubmitting}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="trip-end" className="mb-1 block text-sm font-medium">
            종료일
          </label>
          <input
            id="trip-end"
            type="date"
            value={form.endDate}
            min={form.startDate || undefined}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, endDate: e.target.value }))
            }
            required
            disabled={isSubmitting}
            className={inputClass}
          />
        </div>

        {errorMessage && (
          <p className="text-sm text-destructive" role="alert">
            {errorMessage}
          </p>
        )}

        <footer className="flex justify-end gap-2 pt-2">
          <Button
            type="button"
            variant="outline"
            onClick={handleClose}
            disabled={isSubmitting}
          >
            취소
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "저장 중…" : mode === "create" ? "만들기" : "저장"}
          </Button>
        </footer>
      </form>
    </dialog>
  );

  return createPortal(dialog, document.body);
};

const MyTrip = () => {
  const [trips, setTrips] = useState<TripListDto[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [listError, setListError] = useState<string | null>(null);
  const [modal, setModal] = useState<
    { mode: "create" } | { mode: "edit"; trip: TripListDto } | null
  >(null);

  const fetchTrips = async () => {
    setListError(null);
    setIsLoading(true);
    try {
      setTrips(await tripApi.getMyTrips());
    } catch (error) {
      if (axios.isAxiosError(error)) {
        setListError(error.response?.data?.message);
      } else {
        setListError("여행 목록을 불러오지 못했습니다.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTrips();
  }, []);

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">내 여행</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            여행 일정을 추가하고 관리합니다.
          </p>
        </div>
        <Button type="button" onClick={() => setModal({ mode: "create" })}>
          여행 만들기
        </Button>
      </header>

      {listError && (
        <p className="mb-4 text-sm text-destructive" role="alert">
          {listError}
        </p>
      )}

      <section className="rounded-lg border bg-card">
        {isLoading && (
          <p className="p-8 text-center text-sm text-muted-foreground">
            불러오는 중…
          </p>
        )}

        {!isLoading && trips.length === 0 && (
          <div className="p-8 text-center">
            <p className="text-sm text-muted-foreground">
              등록된 여행이 없습니다.
            </p>
            <Button
              type="button"
              variant="link"
              className="mt-2"
              onClick={() => setModal({ mode: "create" })}
            >
              첫 여행 만들기
            </Button>
          </div>
        )}

        {!isLoading && trips.length > 0 && (
          <ul className="divide-y">
            {trips.map((trip) => (
              <li
                key={trip.id}
                className="flex items-center justify-between gap-4 px-4 py-3"
              >
                <div className="min-w-0">
                  <p className="truncate font-medium">{trip.title}</p>
                  <p className="text-sm text-muted-foreground">
                    {formatDateRange(trip.startDate, trip.endDate)}
                  </p>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setModal({ mode: "edit", trip })}
                >
                  수정
                </Button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <TripFormModal
        open={modal !== null}
        mode={modal?.mode ?? "create"}
        trip={modal?.mode === "edit" ? modal.trip : null}
        onClose={() => setModal(null)}
        onSuccess={fetchTrips}
      />
    </div>
  );
};

export default MyTrip;
