import {
  Popover,
  PopoverButton,
  PopoverPanel,
  Transition,
} from "@headlessui/react";
import { Fragment, useState } from "react";
import dayjs from "dayjs";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/solid";

export default function LyraDatePicker({ selectedDate, onChange, required }) {
  const [currentDate, setCurrentDate] = useState(
    dayjs(selectedDate || new Date()),
  );
  const [isOpen, setIsOpen] = useState(false); // Track popover state

  // Function to update month when clicking previous or next
  const changeMonth = (offset) => {
    setCurrentDate((prevDate) => prevDate.add(offset, "month"));
  };

  const year = currentDate.year();
  const month = currentDate.month();
  const daysInMonth = currentDate.daysInMonth();
  const firstDayOfMonth = dayjs(new Date(year, month, 1)).day();

  // Generate days for the calendar
  const days = Array.from({ length: firstDayOfMonth }, () => null).concat(
    Array.from({ length: daysInMonth }, (_, i) => i + 1),
  );

  return (
    <Popover
      className={`relative w-full font-lato ${required ? "rounded-lg border border-conquellcot" : ""}`}
    >
      {/* Input-like Button */}
      <PopoverButton
        onClick={() => setIsOpen((prev) => !prev)}
        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-left text-oxford-blue focus:border-blue-gray focus:ring-2 focus:ring-blue-gray dark:border-gray-300 dark:bg-white dark:text-oxford-blue"
      >
        {selectedDate ? dayjs(selectedDate).format("MM/DD/YYYY") : "MM/DD/YYYY"}
      </PopoverButton>

      {/* Animated Calendar */}
      <Transition
        as={Fragment}
        show={isOpen} // Ensure the popover opens and closes correctly
        enter="transition ease-out duration-200"
        enterFrom="opacity-0 translate-y-1"
        enterTo="opacity-100 translate-y-0"
        leave="transition ease-in duration-150"
        leaveFrom="opacity-100 translate-y-0"
        leaveTo="opacity-0 translate-y-1"
      >
        <PopoverPanel
          static // Prevents panel from disappearing before state updates
          className="absolute z-50 mt-2 w-72 rounded-lg bg-oxford-blue p-4 text-orange-web shadow-lg"
        >
          <div className="flex items-center justify-between pb-2">
            <button
              type="button"
              onClick={() => changeMonth(-1)}
              className="rounded-md p-2 hover:bg-blue-gray"
            >
              <ChevronLeftIcon className="h-5 w-5" />
            </button>
            <span className="font-bold">{currentDate.format("MMMM YYYY")}</span>
            <button
              type="button"
              onClick={() => changeMonth(1)}
              className="rounded-md p-2 hover:bg-blue-gray"
            >
              <ChevronRightIcon className="h-5 w-5" />
            </button>
          </div>

          {/* Days of the Week */}
          <div className="grid grid-cols-7 gap-1 text-center font-bold">
            {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => (
              <span key={day}>{day}</span>
            ))}
          </div>

          {/* Calendar Days */}
          <div className="mt-2 grid grid-cols-7 gap-1">
            {days.map((day, index) =>
              day ? (
                <button
                  key={index}
                  type="button"
                  onClick={(event) => {
                    event.preventDefault();
                    event.stopPropagation();
                    onChange(new Date(year, month, day));
                    setIsOpen(false); // ✅ Close popover on date selection
                  }}
                  className={`flex h-10 w-10 items-center justify-center rounded-md transition-all ${
                    selectedDate && dayjs(selectedDate).date() === day
                      ? "bg-blue-gray font-bold text-white"
                      : "hover:bg-orange-web hover:text-white"
                  }`}
                >
                  {day}
                </button>
              ) : (
                <span key={index} className="h-10 w-10"></span>
              ),
            )}
          </div>
        </PopoverPanel>
      </Transition>
    </Popover>
  );
}
