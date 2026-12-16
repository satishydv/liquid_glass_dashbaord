import React from 'react';
import { useToast } from './ToastContext';

const SummarizeGlyph: React.FC = () => (
  <svg
    viewBox="0 0 28 28"
    fill="none"
    aria-hidden="true"
    className="w-[26px] h-[26px] drop-shadow-[0_1.5px_2px_rgba(14,22,88,0.45)]"
  >
    {/* Top text line */}
    <rect x="4" y="6.5" width="15" height="2.7" rx="1.35" fill="#CCD8FF" />
    {/* Middle short line */}
    <rect x="4" y="12.2" width="7.8" height="2.7" rx="1.35" fill="#CCD8FF" />
    {/* Bottom short line */}
    <rect x="4" y="17.9" width="5.6" height="2.7" rx="1.35" fill="#CCD8FF" />
    {/* 4-point sparkle star */}
    <path
      d="M17.8 10.6C18.05 13.75 19.25 14.95 22.4 15.2C19.25 15.45 18.05 16.65 17.8 19.8C17.55 16.65 16.35 15.45 13.2 15.2C16.35 14.95 17.55 13.75 17.8 10.6Z"
      fill="#DAE4FF"
    />
  </svg>
);

const DraftGlyph: React.FC = () => (
  <svg
    viewBox="0 0 28 28"
    fill="none"
    aria-hidden="true"
    className="w-[26px] h-[26px] drop-shadow-[0_1.5px_2px_rgba(4,52,36,0.45)]"
  >
    {/* Two crisp speed lines */}
    <rect x="4.5" y="9" width="7.2" height="2.3" rx="1.15" fill="#B6FCE4" />
    <rect x="6.5" y="13.4" width="4.4" height="2.3" rx="1.15" fill="#B6FCE4" />
    {/* Angled solid pencil/nib */}
    <path
      d="M19.6 7.4C20.5 6.5 21.95 6.5 22.85 7.4L23.1 7.65C24 8.55 24 10 23.1 10.9L14.55 19.45C14.15 19.85 13.65 20.12 13.1 20.23L9.9 20.88C9.32 21 8.8 20.48 8.92 19.9L9.57 16.7C9.68 16.15 9.95 15.65 10.35 15.25L19.6 7.4Z"
      fill="#C2FDE8"
    />
  </svg>
);

const UpdateGroupGlyph: React.FC = () => (
  <svg
    viewBox="0 0 28 28"
    fill="none"
    aria-hidden="true"
    className="w-[27px] h-[27px] drop-shadow-[0_1.5px_2px_rgba(74,26,4,0.48)]"
  >
    {/* Left flanking person */}
    <circle cx="7.4" cy="12.2" r="2.25" fill="#F9B580" />
    <path
      d="M3.6 19.6C3.6 17.5 5.1 16 7.2 16C8.15 16 8.98 16.32 9.6 16.86C8.62 17.7 8.05 18.88 8.0 20.2H4.2C3.85 20.2 3.6 19.94 3.6 19.6Z"
      fill="#F9B580"
    />
    {/* Right flanking person */}
    <circle cx="20.6" cy="12.2" r="2.25" fill="#F9B580" />
    <path
      d="M24.4 19.6C24.4 17.5 22.9 16 20.8 16C19.85 16 19.02 16.32 18.4 16.86C19.38 17.7 19.95 18.88 20.0 20.2H23.8C24.15 20.2 24.4 19.94 24.4 19.6Z"
      fill="#F9B580"
    />
    {/* Center hero person */}
    <circle cx="14" cy="10.4" r="3.05" fill="#FFD1AB" />
    <path
      d="M9.1 20.3C9.1 17.45 11.2 15.35 14 15.35C16.8 15.35 18.9 17.45 18.9 20.3C18.9 20.72 18.56 21.05 18.15 21.05H9.85C9.44 21.05 9.1 20.72 9.1 20.3Z"
      fill="#FFD1AB"
    />
  </svg>
);

interface ActionItem {
  id: string;
  title: string;
  subtitle: string;
  orbClass: string;
  icon: React.ReactNode;
  toastTitle: string;
  toastDesc: string;
  variant: 'info' | 'success' | 'accent';
}

const CHAT_ACTIONS: ActionItem[] = [
  {
    id: 'summarize',
    title: 'Summarize',
    subtitle: 'Catch up on unread chats fast',
    orbClass: 'glossy-orb-blue',
    icon: <SummarizeGlyph />,
    toastTitle: 'Summary ready',
    toastDesc: 'Caught up on 12 unread messages in your schedule thread.',
    variant: 'info',
  },
  {
    id: 'draft',
    title: 'Draft',
    subtitle: 'Write a polished reply in seconds',
    orbClass: 'glossy-orb-teal',
    icon: <DraftGlyph />,
    toastTitle: 'Reply drafted',
    toastDesc: 'Polished response prepared and ready to send.',
    variant: 'success',
  },
  {
    id: 'update',
    title: 'Update',
    subtitle: 'Send one message to the group',
    orbClass: 'glossy-orb-amber',
    icon: <UpdateGroupGlyph />,
    toastTitle: 'Group update sent',
    toastDesc: 'Your update has been shared with the training group.',
    variant: 'accent',
  },
];

interface ChatActionStackProps {
  layout?: 'vertical' | 'horizontal';
}

export const ChatActionStack: React.FC<ChatActionStackProps> = ({
  layout = 'vertical',
}) => {
  const { showToast } = useToast();
  const isHorizontal = layout === 'horizontal';

  return (
    <div
      className={
        isHorizontal
          ? 'w-full grid grid-cols-1 md:grid-cols-3 gap-3.5'
          : 'w-full max-w-[436px] space-y-3.5'
      }
    >
      {CHAT_ACTIONS.map((item) => (
        <button
          key={item.id}
          type="button"
          onClick={() =>
            showToast({
              title: item.toastTitle,
              description: item.toastDesc,
              variant: item.variant,
            })
          }
          className={`liquid-glass-action-tile w-full rounded-[24px] flex items-center text-left cursor-pointer ${
            isHorizontal ? 'px-3.5 py-3 gap-3' : 'px-4 py-3.5 gap-4'
          }`}
        >
          <span
            className={`${item.orbClass} relative z-10 rounded-full flex items-center justify-center shrink-0 ${
              isHorizontal ? 'w-[46px] h-[46px]' : 'w-[54px] h-[54px]'
            }`}
          >
            {item.icon}
          </span>
          <span className="relative z-10 min-w-0 flex-1">
            <span
              className={`block font-medium tracking-[-0.015em] text-[#F5F5F7] leading-snug ${
                isHorizontal ? 'text-[15.5px]' : 'text-[17.5px]'
              }`}
            >
              {item.title}
            </span>
            <span
              className={`block font-normal text-[#B6B6C0] leading-snug mt-0.5 ${
                isHorizontal ? 'text-[12px]' : 'text-[14.5px] truncate'
              }`}
            >
              {item.subtitle}
            </span>
          </span>
        </button>
      ))}
    </div>
  );
};
