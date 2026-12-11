import style from './Banner.module.css'
import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { bannerAPI } from '../../../utils/api'
import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'

export default function Banner()
{
    const [bannerUrl, setBannerUrl] = useState(null);
    const [loading, setLoading] = useState(true);
    const [imageLoaded, setImageLoaded] = useState(false);

    useEffect(() => {
        let cancelled = false;
        let objectUrl = null;

        const fetchBanner = async () => {
            try {
                const result = await bannerAPI.checkBannerExists();
                if (!cancelled && result.exists && result.data) {
                    objectUrl = URL.createObjectURL(result.data);
                    setBannerUrl(objectUrl);
                }
            } catch {
                // No custom banner, will use default
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        };
        fetchBanner();

        // Cleanup object URL on unmount
        return () => {
            cancelled = true;
            if (objectUrl) {
                URL.revokeObjectURL(objectUrl);
            }
        };
    }, []);

    // Show skeleton while fetching from backend, or while custom banner image is still loading
    const showSkeleton = loading || (bannerUrl && !imageLoaded);

    if (!loading && !bannerUrl) {
        // Default banner with animation (original)
        return(
            <motion.div 
                className={style.banner}
                initial={{ opacity: 0}}
                animate={{ opacity: 1}}
                transition={{ duration: 1 }}
            >
                <motion.h1
                    initial={{ x: -100, opacity: 0 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1 }}
                >
                    Welcome to Bioryx
                </motion.h1>
                <motion.h3
                    initial={{ x: 100, opacity: 0 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, delay: 0.5 }}
                >
                    -Where Biology meets purpose
                </motion.h3>
            </motion.div>
        )
    }

    return (
        <>
            {showSkeleton && (
                <div className={style.skeletonWrapper}>
                    <Skeleton
                        height="100%"
                        width="100%"
                        borderRadius={0}
                        baseColor="#e0e8de"
                        highlightColor="#f0f5ee"
                        containerClassName={style.skeletonContainer}
                    />
                </div>
            )}

            {/* If a custom banner image exists in MongoDB, mount it so onLoad can fire */}
            {bannerUrl && (
                <motion.div 
                    className={style.customBanner}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: imageLoaded ? 1 : 0 }}
                    transition={{ duration: 1 }}
                    style={{ display: imageLoaded ? 'block' : 'none' }}
                >
                    <img 
                        src={bannerUrl} 
                        alt="Bioryx Banner" 
                        className={style.customBannerImage}
                        onLoad={() => setImageLoaded(true)}
                        onError={() => {
                            URL.revokeObjectURL(bannerUrl);
                            setBannerUrl(null);
                            setImageLoaded(false);
                        }}
                    />
                </motion.div>
            )}
        </>
    );
}