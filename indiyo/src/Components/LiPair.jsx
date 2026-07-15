
export const LiPair = ({ labelText, labelFor, inputType, inputPlaceholder }) => {
  return (
    <div class="mb-5">
      <label
        for={labelFor}
        class="block mb-2.5 text-sm font-medium text-heading"
      >
        {labelText}
      </label>
      <input
        type={inputType}
        id={labelFor}
        class="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
        placeholder={inputPlaceholder}
        required
      />
    </div>
  );
};
