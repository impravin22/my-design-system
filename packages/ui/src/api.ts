import { accordionApi } from "./components/accordion.api";
import { alertApi } from "./components/alert.api";
import { alertDialogApi } from "./components/alert-dialog.api";
import { badgeApi } from "./components/badge.api";
import { buttonApi } from "./components/button.api";
import { cardApi } from "./components/card.api";
import { checkboxApi } from "./components/checkbox.api";
import { comboboxApi } from "./components/combobox.api";
import { dialogApi } from "./components/dialog.api";
import { dropdownMenuApi } from "./components/dropdown-menu.api";
import { fieldApi } from "./components/field.api";
import { inputApi } from "./components/input.api";
import { popoverApi } from "./components/popover.api";
import { radioApi } from "./components/radio.api";
import { selectApi } from "./components/select.api";
import { sheetApi } from "./components/sheet.api";
import { switchApi } from "./components/switch.api";
import { tableApi } from "./components/table.api";
import { tabsApi } from "./components/tabs.api";
import { textareaApi } from "./components/textarea.api";
import { toastApi } from "./components/toast.api";
import { tooltipApi } from "./components/tooltip.api";
import { spinnerApi } from "./components/spinner.api";
import { skeletonApi } from "./components/skeleton.api";
import { progressApi } from "./components/progress.api";
import { separatorApi } from "./components/separator.api";
import { avatarApi } from "./components/avatar.api";
import { tagApi } from "./components/tag.api";
import { linkApi } from "./components/link.api";
import { breadcrumbApi } from "./components/breadcrumb.api";
import { listApi } from "./components/list.api";
import { emptyStateApi } from "./components/empty-state.api";
import { paginationApi } from "./components/pagination.api";
import { sliderApi } from "./components/slider.api";
import { segmentedControlApi } from "./components/segmented-control.api";
import { datePickerApi } from "./components/date-picker.api";
import { sideNavigationApi } from "./components/side-navigation.api";
import { heroApi } from "./components/hero.api";
import { anchorLinksApi } from "./components/anchor-links.api";
import { featureListApi } from "./components/feature-list.api";
import { productCardApi } from "./components/product-card.api";
import { carouselApi } from "./components/carousel.api";
import { bentoApi } from "./components/bento.api";
import { quoteApi } from "./components/quote.api";
import { callToActionApi } from "./components/call-to-action.api";
import { siteHeaderApi } from "./components/site-header.api";
import { siteFooterApi } from "./components/site-footer.api";
import { searchBarApi } from "./components/search-bar.api";
import { languageSwitcherApi } from "./components/language-switcher.api";
import { articleCardApi } from "./components/article-card.api";
import { imageFrameApi } from "./components/image-frame.api";
import type { ComponentDoc } from "./lib/component-doc";

export type { ComponentDoc, PropDoc } from "./lib/component-doc";

export const componentApi = [
  buttonApi,
  inputApi,
  textareaApi,
  fieldApi,
  checkboxApi,
  radioApi,
  switchApi,
  selectApi,
  comboboxApi,
  dialogApi,
  alertDialogApi,
  sheetApi,
  popoverApi,
  tooltipApi,
  dropdownMenuApi,
  tabsApi,
  accordionApi,
  toastApi,
  cardApi,
  badgeApi,
  alertApi,
  tableApi,
  spinnerApi,
  skeletonApi,
  progressApi,
  separatorApi,
  avatarApi,
  tagApi,
  linkApi,
  breadcrumbApi,
  listApi,
  emptyStateApi,
  paginationApi,
  sliderApi,
  segmentedControlApi,
  datePickerApi,
  sideNavigationApi,
  heroApi,
  anchorLinksApi,
  featureListApi,
  productCardApi,
  carouselApi,
  bentoApi,
  quoteApi,
  callToActionApi,
  siteHeaderApi,
  siteFooterApi,
  searchBarApi,
  languageSwitcherApi,
  articleCardApi,
  imageFrameApi,
] as const satisfies readonly ComponentDoc[];

export type ComponentSlug = (typeof componentApi)[number]["slug"];
