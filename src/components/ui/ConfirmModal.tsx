import type { ReactNode } from "react";
import { Modal, Pressable, Text, View } from "react-native";

type ConfirmModalProps = {
  visible: boolean;
  title: string;
  onClose: () => void;
  actions: {
    onClick: () => void | Promise<void>;
    title: string;
  }[];
  cancelLabel?: string;
  children?: ReactNode;
};

export default function ConfirmModal({
  visible,
  title,
  onClose,
  actions,
  cancelLabel = "Anuluj",
  children,
}: ConfirmModalProps) {
  function handleAction(onClick: () => void | Promise<void>) {
    onClose();
    void onClick();
  }

  return (
    <Modal
      animationType="fade"
      transparent
      visible={visible}
      onRequestClose={onClose}
    >
      <View className="flex-1 items-center justify-center bg-black/60 p-6">
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Zamknij okno"
          onPress={onClose}
          className="absolute inset-0"
        />
        <View
          accessibilityViewIsModal
          className="w-full max-w-[420px] gap-5 rounded-2xl bg-[#242424] p-6"
        >
          <Text className="text-center text-lg font-semibold text-white">
            {title}
          </Text>
          {children}
          <View className="flex-row flex-wrap justify-between gap-3">
            {actions.map((action) => (
              <Pressable
                key={action.title}
                accessibilityRole="button"
                onPress={() => handleAction(action.onClick)}
                className="min-h-11 items-center justify-center rounded-lg bg-blue-600 px-4"
              >
                <Text className="font-semibold text-white">{action.title}</Text>
              </Pressable>
            ))}
            <View className="items-end w-full">
              <Pressable
                accessibilityRole="button"
                onPress={onClose}
                className="min-h-11 items-center justify-center rounded-lg bg-[#505050] px-4"
              >
                <Text className="font-semibold text-white">{cancelLabel}</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
}
