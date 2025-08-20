import AnimateTitle from "./AnimateTitle";
import Button from "./Button";

const ImageClipBox = ({ src, clipClass }) => (
	<div className={clipClass}>
		<img src={src} />
	</div>
);

const Contact = () => {
	return (
		<div id="contact" className="my-20 px-10 w-screen min-h-96">
			<div className="relative bg-black py-24 rounded-lg sm:overflow-hidden text-blue-50">
				<div className="hidden sm:block top-0 -left-20 lg:left-20 absolute w-72 lg:w-96 h-full overflow-hidden">
					<ImageClipBox
						src="/img/contact-1.webp"
						clipClass="contact-clip-path-1"
					/>
					<ImageClipBox
						src="/img/contact-2.webp"
						clipClass="contact-clip-path-2 lg:translate-y-40 translate-y-60"
					/>
				</div>

				<div className="-top-40 sm:top-1/2 lg:top-20 md:right-10 left-20 md:left-auto absolute w-60 lg:w-80">
					<ImageClipBox
						src="/img/swordman-partial.webp"
						clipClass="absolute md:scale-125"
					/>
					<ImageClipBox
						src="/img/swordman.webp"
						clipClass="sword-man-clip-path md:scale-125"
					/>
				</div>

				<div className="flex flex-col items-center text-center">
					<p className="mb-10 font-general text-[10px] uppercase">
						Join Zentry
					</p>

					<AnimateTitle
						title="let&#39;s b<b>u</b>ild the <br /> new era of <br /> g<b>a</b>ming t<b>o</b>gether."
						className="w-full font-zentry !font-black !md:text-[6.2rem] !text-5xl !leading-[.9] special-font"
					/>

					<Button title="contact us" containerClass="mt-10 cursor-pointer" />
				</div>
			</div>
		</div>
	);
};

export default Contact;
