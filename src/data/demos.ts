import type { ImageMetadata } from "astro";
import geometryIcon from "../assets/GeometryTools_Icon_256.png";
import boxSelectIcon from "../assets/BoxSelect_Icon_256.png";
import buttonIcon from "../assets/ButtonManager_Icon_256.png";
import lightingIcon from "../assets/LightingChangerPreview_Icon_256.png";
import cutVideo from "../assets/videos/cut into part 2026-12-28_01-27-44.mp4";
import frameVideo from "../assets/videos/frame 2026-12-28_00-55-52.mp4";
import distributeVideo from "../assets/videos/distribute 2026-12-28_00-57-00.mp4";
import hollowVideo from "../assets/videos/hollow 2026-12-28_00-57-39.mp4";
import originVideo from "../assets/videos/model origin 2026-12-28_00-52-58.mp4";
import boxSelectVideo from "../assets/videos/box select 2026-12-28_01-03-06.mp4";
import lightingVideo from "../assets/videos/lighting changer preview 2026-12-28_01-03-54.mp4";

export type Demo = {
	title: string;
	explainer: string;
	video: string;
};

export type PluginSection = {
	name: string;
	icon: ImageMetadata;
	demos: Demo[];
};

export const sections: PluginSection[] = [
	{
		name: "Geometry Tools",
		icon: geometryIcon,
		demos: [
			{
				title: "Cut into part",
				explainer:
					"Select a part as your mask, press Negate. Then place it inside a wall or frame, and press Cut. You can use multiple masks or select multiple parts.",
				video: cutVideo,
			},
			{
				title: "Create frame around parts",
				explainer:
					"Creates a frame around every selected part. Direction decides where the holes will be.",
				video: frameVideo,
			},
			{
				title: "Distribute evenly between parts",
				explainer:
					"Select multiple parts, and it evenly distributes the parts placed in between the two farthest parts.",
				video: distributeVideo,
			},
			{
				title: "Hollow / Create room",
				explainer:
					"Select one or more parts, set thickness and location, and each one becomes an enclosed box.",
				video: hollowVideo,
			},
			{
				title: "Set Model Origin",
				explainer:
					"Recenter origin sets the model's origin to the center of parts, and parts to origin moves the center of parts to the model's origin.",
				video: originVideo,
			},
		],
	},
	{
		name: "Box Selector",
		icon: boxSelectIcon,
		demos: [
			{
				title: "Select inside a box",
				explainer:
					"Select parts that form a box, then select everything inside it.",
				video: boxSelectVideo,
			},
		],
	},
	{
		name: "Lighting Changer Preview",
		icon: lightingIcon,
		demos: [
			{
				title: "Preview lighting changers",
				explainer:
					"Preview, undo, and export lighting changers without playtesting.",
				video: lightingVideo,
			},
		],
	},
];
