import { Description, Dialog, DialogPanel, DialogTitle, Transition } from '@headlessui/react';
import { Fragment, useState } from 'react';
import { CalendarDaysIcon, SparklesIcon, XMarkIcon } from '@heroicons/react/24/outline';

const STORAGE_KEY = 'portela-aviso-cierre-enero-2027';
// El taller retoma la atención el 15 de enero: desde esa fecha el aviso no se muestra.
const REOPEN_DATE = new Date(2027, 0, 15);

const hasWorkshopReopened = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return today >= REOPEN_DATE;
};

const shouldShowNotice = () => {
    if (typeof window === 'undefined') return false;
    if (hasWorkshopReopened()) return false;

    try {
        return localStorage.getItem(STORAGE_KEY) !== 'true';
    } catch {
        return true;
    }
};

export default function ClosedNoticeModal() {
    const [isOpen, setIsOpen] = useState(shouldShowNotice);

    const closeModal = () => {
        setIsOpen(false);
        try {
            localStorage.setItem(STORAGE_KEY, 'true');
        } catch {
            // Si el navegador bloquea el almacenamiento, el aviso igual se cierra en esta visita.
        }
    };

    if (hasWorkshopReopened()) return null;

    return (
        <Transition appear show={isOpen} as={Fragment}>
            <Dialog as="div" className="relative z-[60]" onClose={closeModal}>
                <Transition.Child
                    as={Fragment}
                    enter="ease-out duration-300"
                    enterFrom="opacity-0"
                    enterTo="opacity-100"
                    leave="ease-in duration-200"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                >
                    <div className="fixed inset-0 bg-gray-900/20 backdrop-blur-sm" />
                </Transition.Child>

                <div className="fixed inset-0 overflow-y-auto">
                    <div className="flex min-h-full items-center justify-center p-4 text-center">
                        <Transition.Child
                            as={Fragment}
                            enter="ease-out duration-300"
                            enterFrom="opacity-0 scale-95"
                            enterTo="opacity-100 scale-100"
                            leave="ease-in duration-200"
                            leaveFrom="opacity-100 scale-100"
                            leaveTo="opacity-0 scale-95"
                        >
                            <DialogPanel className="relative w-full max-w-xl transform overflow-hidden rounded-2xl bg-white text-left align-middle shadow-xl transition-all border-t-4 border-taller-red">
                                <button
                                    onClick={closeModal}
                                    className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/90 hover:bg-white shadow-lg transition-colors"
                                    aria-label="Cerrar aviso"
                                >
                                    <XMarkIcon className="h-6 w-6 text-gray-600" />
                                </button>

                                <div className="p-8">
                                    <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-taller-blue text-white">
                                        <CalendarDaysIcon className="h-6 w-6" aria-hidden="true" />
                                    </div>

                                    <DialogTitle
                                        as="h3"
                                        className="text-center text-2xl sm:text-3xl font-bold text-gray-900 mb-4 border-b-4 border-taller-blue pb-3"
                                    >
                                        <span className="inline-flex items-center justify-center gap-2">
                                            <SparklesIcon className="h-6 w-6 text-taller-red" aria-hidden="true" />
                                            Felices fiestas
                                            <SparklesIcon className="h-6 w-6 text-taller-red" aria-hidden="true" />
                                        </span>
                                        <span className="mt-2 block text-taller-blue">Taller cerrado hasta el 15 de enero</span>
                                        {/* <span className="mt-1 block text-taller-blue">hasta el 15 de enero</span> */}
                                    </DialogTitle>

                                    <Description className="mt-4 text-center text-gray-600 leading-relaxed">
                                        Portela Alineaciones permanecerá cerrado hasta el 15 de enero. A partir de esa fecha retomaremos la atención habitual.
                                    </Description>

                                    <div className="mt-6 p-4 bg-gray-50 rounded-lg border-l-4 border-taller-blue">
                                        <p className="text-sm text-gray-700">
                                            El horario habitual es de lunes a viernes, de 9:00 a 13:00 y de 14:00 a 17:00.
                                        </p>
                                    </div>

                                    <div className="mt-8 flex justify-center">
                                        <button
                                            type="button"
                                            onClick={closeModal}
                                            className="inline-flex items-center px-5 py-2.5 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-taller-blue hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-taller-blue transition-transform transform hover:scale-105"
                                        >
                                            Entendido
                                        </button>
                                    </div>
                                </div>
                            </DialogPanel>
                        </Transition.Child>
                    </div>
                </div>
            </Dialog>
        </Transition>
    );
}
